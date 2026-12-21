"use server";

import { eq } from "drizzle-orm";
import { refresh, updateTag } from "next/cache";
import { logError } from "@/lib/actions/log";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteStored, isStoredFileUrl, isStoredUrl } from "@/lib/storage";
import { downloads, inquiries, notices, projects } from "@/lib/db/schema";
import { downloadSchema, idSchema, invalid, noticeSchema, projectSchema, type FormState } from "@/lib/validation";

type Db = NonNullable<typeof db>;
const fail = (message: string): FormState => ({ ok: false, message });
const done = (message: string): FormState => ({ ok: true, message });
const missing = fail("이미 삭제된 항목입니다. 목록을 새로고침해 주세요.");

/** 모든 관리자 액션은 이 함수를 거쳐 세션을 확인한 뒤 DB에 접근한다. */
async function asAdmin(run: (db: Db) => Promise<FormState>): Promise<FormState> {
  if (!(await isAdmin())) {
    return fail("로그인 시간이 지났습니다. 새 창에서 다시 로그인한 뒤 이 화면에서 한 번 더 눌러 주세요.");
  }
  if (!db) return fail("데이터베이스가 연결되지 않아 저장할 수 없습니다.");
  try {
    return await run(db);
  } catch (error) {
    logError("admin", error);
    return fail("처리하지 못했습니다. 잠시 후 다시 시도해 주세요.");
  }
}

/** 수정이면 번호, 새로 등록이면 null, 값이 잘못되었으면 undefined */
function formId(formData: FormData): number | null | undefined {
  const raw = formData.get("id");
  return raw ? idSchema.safeParse(raw).data : null;
}

export async function setInquiryStatus(id: number, status: "new" | "done"): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success || (status !== "new" && status !== "done")) return missing;
    const rows = await db.update(inquiries).set({ status, completedAt: status === "done" ? new Date() : null }).where(eq(inquiries.id, parsed.data)).returning({ id: inquiries.id });
    refresh();
    return rows.length ? done(status === "done" ? "처리 완료로 표시했습니다." : "새 문의로 되돌렸습니다.") : missing;
  });
}

export async function deleteInquiry(id: number): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success) return missing;
    await db.delete(inquiries).where(eq(inquiries.id, parsed.data));
    refresh();
    return done("문의를 삭제했습니다.");
  });
}

export async function saveNotice(formData: FormData): Promise<FormState> {
  return asAdmin(async (db) => {
    const id = formId(formData);
    const parsed = noticeSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return invalid(parsed.error);
    if (id === undefined) return missing;
    const rows = id
      ? await db.update(notices).set(parsed.data).where(eq(notices.id, id)).returning({ id: notices.id })
      : await db.insert(notices).values(parsed.data).returning({ id: notices.id });
    if (!rows.length) return missing;
    updateTag("notices");
    return done(parsed.data.published ? "공지사항을 저장했습니다. 홈페이지에 바로 표시됩니다." : "공지사항을 비공개로 저장했습니다.");
  });
}

export async function deleteNotice(id: number): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success) return missing;
    await db.delete(notices).where(eq(notices.id, parsed.data));
    updateTag("notices");
    return done("공지사항을 삭제했습니다.");
  });
}

/** 관리자에서 올린 사진·파일만 저장소에서 지운다. public 폴더 파일은 건드리지 않는다. 실패해도 저장 결과에는 영향을 주지 않는다. */
async function removePhotos(images: string[]) {
  try {
    await deleteStored(images);
  } catch (error) {
    logError("storage", error);
  }
}

export async function saveProject(formData: FormData): Promise<FormState> {
  return asAdmin(async (db) => {
    const id = formId(formData);
    const parsed = projectSchema.safeParse({ ...Object.fromEntries(formData), images: formData.getAll("images") });
    if (!parsed.success) return invalid(parsed.error);
    if (id === undefined) return missing;
    if (parsed.data.images.some((src) => src.startsWith("https://") && !isStoredUrl(src))) {
      return { ok: false, message: "", errors: { images: ["사용할 수 없는 사진 주소가 있습니다."] } };
    }
    if (id) {
      const [before] = await db.select({ images: projects.images }).from(projects).where(eq(projects.id, id));
      if (!before) return missing;
      await db.update(projects).set(parsed.data).where(eq(projects.id, id));
      await removePhotos(before.images.filter((src) => !parsed.data.images.includes(src)));
    } else {
      await db.insert(projects).values(parsed.data);
    }
    updateTag("projects");
    return done("시공실적을 저장했습니다. 홈페이지에 바로 표시됩니다.");
  });
}

export async function deleteProject(id: number): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success) return missing;
    const [row] = await db.delete(projects).where(eq(projects.id, parsed.data)).returning({ images: projects.images });
    if (row) await removePhotos(row.images);
    updateTag("projects");
    return done("시공실적을 삭제했습니다.");
  });
}

export async function saveDownload(formData: FormData): Promise<FormState> {
  return asAdmin(async (db) => {
    const id = formId(formData);
    const parsed = downloadSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return invalid(parsed.error);
    if (id === undefined) return missing;
    if (parsed.data.url.startsWith("https://") && !isStoredFileUrl(parsed.data.url)) {
      return { ok: false, message: "", errors: { url: ["사용할 수 없는 파일 주소입니다."] } };
    }
    if (id) {
      const [before] = await db.select({ url: downloads.url }).from(downloads).where(eq(downloads.id, id));
      if (!before) return missing;
      await db.update(downloads).set(parsed.data).where(eq(downloads.id, id));
      if (before.url !== parsed.data.url) await removePhotos([before.url]);
    } else {
      await db.insert(downloads).values(parsed.data);
    }
    updateTag("downloads");
    return done(parsed.data.published ? "자료를 저장했습니다. 홈페이지 자료실에 바로 표시됩니다." : "자료를 비공개로 저장했습니다.");
  });
}

export async function deleteDownload(id: number): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success) return missing;
    const [row] = await db.delete(downloads).where(eq(downloads.id, parsed.data)).returning({ url: downloads.url });
    if (row) await removePhotos([row.url]);
    updateTag("downloads");
    return done("자료를 삭제했습니다.");
  });
}
