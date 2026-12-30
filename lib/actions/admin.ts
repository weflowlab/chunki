"use server";

import { asc, eq, max } from "drizzle-orm";
import { refresh, updateTag } from "next/cache";
import { logError } from "@/lib/actions/log";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteStored, isStoredFileUrl, isStoredUrl } from "@/lib/storage";
import { certificates, downloads, inquiries, licenses, notices, projects, settings } from "@/lib/db/schema";
import { certificateSchema, downloadSchema, idSchema, invalid, licenseSchema, noticeSchema, projectSchema, socialSchema, type FormState } from "@/lib/validation";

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

export async function saveSocialLinks(formData: FormData): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = socialSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return invalid(parsed.error);
    for (const [key, value] of Object.entries(parsed.data)) {
      await db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
    }
    updateTag("settings");
    refresh();
    return done("SNS 링크를 저장했습니다. 홈페이지에 바로 표시됩니다.");
  });
}

export async function saveLicense(formData: FormData): Promise<FormState> {
  return asAdmin(async (db) => {
    const id = formId(formData);
    const parsed = licenseSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return invalid(parsed.error);
    if (id === undefined) return missing;
    if (id) {
      const rows = await db.update(licenses).set(parsed.data).where(eq(licenses.id, id)).returning({ id: licenses.id });
      if (!rows.length) return missing;
    } else {
      const [{ last }] = await db.select({ last: max(licenses.sortOrder) }).from(licenses);
      await db.insert(licenses).values({ ...parsed.data, sortOrder: (last ?? 0) + 1 });
    }
    updateTag("certificates");
    return done(parsed.data.published ? "면허를 저장했습니다. 홈페이지에 바로 표시됩니다." : "면허를 비공개로 저장했습니다.");
  });
}

export async function deleteLicense(id: number): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success) return missing;
    await db.delete(licenses).where(eq(licenses.id, parsed.data));
    updateTag("certificates");
    return done("면허를 삭제했습니다.");
  });
}

export async function saveCertificate(formData: FormData): Promise<FormState> {
  return asAdmin(async (db) => {
    const id = formId(formData);
    const parsed = certificateSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return invalid(parsed.error);
    if (id === undefined) return missing;
    if (parsed.data.image.startsWith("https://") && !isStoredUrl(parsed.data.image)) {
      return { ok: false, message: "", errors: { image: ["사용할 수 없는 이미지 주소입니다."] } };
    }
    if (id) {
      const [before] = await db.select({ image: certificates.image }).from(certificates).where(eq(certificates.id, id));
      if (!before) return missing;
      await db.update(certificates).set(parsed.data).where(eq(certificates.id, id));
      if (before.image !== parsed.data.image) await removePhotos([before.image]);
    } else {
      const [{ last }] = await db.select({ last: max(certificates.sortOrder) }).from(certificates);
      await db.insert(certificates).values({ ...parsed.data, sortOrder: (last ?? 0) + 1 });
    }
    updateTag("certificates");
    return done(parsed.data.published ? "인증 자료를 저장했습니다. 홈페이지에 바로 표시됩니다." : "인증 자료를 비공개로 저장했습니다.");
  });
}

export async function deleteCertificate(id: number): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success) return missing;
    const [row] = await db.delete(certificates).where(eq(certificates.id, parsed.data)).returning({ image: certificates.image });
    if (row) await removePhotos([row.image]);
    updateTag("certificates");
    return done("인증 자료를 삭제했습니다.");
  });
}

/** 바로 위나 아래 항목과 순서를 맞바꾼다. 인증 자료는 같은 분류 안에서만 움직인다. */
async function swapOrder(
  rows: { id: number; sortOrder: number }[],
  id: number,
  step: -1 | 1,
  write: (id: number, sortOrder: number) => Promise<unknown>,
): Promise<FormState | null> {
  const index = rows.findIndex((r) => r.id === id);
  if (index < 0) return missing;
  const other = rows[index + step];
  if (!other) return null;
  // 예전 데이터에 같은 순서 값이 있어도 확실히 바뀌도록 목록 위치를 기준으로 다시 매긴다.
  const order = rows.map((r, i) => ({ id: r.id, sortOrder: rows[0].sortOrder + i }));
  [order[index].sortOrder, order[index + step].sortOrder] = [order[index + step].sortOrder, order[index].sortOrder];
  for (const [i, r] of order.entries()) if (r.sortOrder !== rows[i].sortOrder) await write(r.id, r.sortOrder);
  return null;
}

export async function moveLicense(id: number, step: -1 | 1): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success || (step !== -1 && step !== 1)) return missing;
    const rows = await db.select({ id: licenses.id, sortOrder: licenses.sortOrder }).from(licenses).orderBy(asc(licenses.sortOrder), asc(licenses.id));
    const result = await swapOrder(rows, parsed.data, step, (rowId, sortOrder) => db.update(licenses).set({ sortOrder }).where(eq(licenses.id, rowId)));
    if (result) return result;
    updateTag("certificates");
    refresh();
    return done("순서를 바꿨습니다.");
  });
}

export async function moveCertificate(id: number, step: -1 | 1): Promise<FormState> {
  return asAdmin(async (db) => {
    const parsed = idSchema.safeParse(id);
    if (!parsed.success || (step !== -1 && step !== 1)) return missing;
    const [target] = await db.select({ groupName: certificates.groupName }).from(certificates).where(eq(certificates.id, parsed.data));
    if (!target) return missing;
    const rows = await db
      .select({ id: certificates.id, sortOrder: certificates.sortOrder })
      .from(certificates)
      .where(eq(certificates.groupName, target.groupName))
      .orderBy(asc(certificates.sortOrder), asc(certificates.id));
    const result = await swapOrder(rows, parsed.data, step, (rowId, sortOrder) => db.update(certificates).set({ sortOrder }).where(eq(certificates.id, rowId)));
    if (result) return result;
    updateTag("certificates");
    refresh();
    return done("순서를 바꿨습니다.");
  });
}
