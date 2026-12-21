import "server-only";
import { and, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { logError } from "@/lib/actions/log";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { downloads, inquiries, notices, projects } from "@/lib/db/schema";
import { storageReady } from "@/lib/storage";

/** 관리자 화면 조회. 모든 함수가 세션을 먼저 확인하고, 캐시하지 않은 최신 값을 읽는다. */

export const PAGE_SIZE = 30;
export type Result<T> = { data: T } | { problem: "no-db" | "error" };

async function read<T>(run: (d: NonNullable<typeof db>) => Promise<T>): Promise<Result<T>> {
  await requireAdmin();
  if (!db) return { problem: "no-db" };
  try {
    return { data: await run(db) };
  } catch (error) {
    logError("admin read", error);
    return { problem: "error" };
  }
}

export const listInquiries = (status: "new" | "done" | null, page: number) =>
  read(async (d) => {
    const where = status ? eq(inquiries.status, status) : undefined;
    const [rows, totals] = await Promise.all([
      d.select().from(inquiries).where(where).orderBy(desc(inquiries.createdAt), desc(inquiries.id)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
      d.select({ status: inquiries.status, n: count() }).from(inquiries).groupBy(inquiries.status),
    ]);
    const of = (s: string) => totals.find((t) => t.status === s)?.n ?? 0;
    return { rows, newCount: of("new"), doneCount: of("done") };
  });

export const listNotices = () =>
  read((d) =>
    d
      .select({ id: notices.id, title: notices.title, pinned: notices.pinned, published: notices.published, createdAt: notices.createdAt })
      .from(notices)
      .orderBy(desc(notices.pinned), desc(notices.createdAt)),
  );

export const findNotice = (id: number) => read(async (d) => (await d.select().from(notices).where(eq(notices.id, id)))[0] ?? null);

export const listProjects = (query: string, page: number) =>
  read(async (d) => {
    const words = query.split(/\s+/).filter(Boolean).slice(0, 5);
    const where = and(
      ...words.map((word) => {
        const pattern = `%${word.replace(/[\\%_]/g, "\\$&")}%`;
        return or(
          ilike(projects.title, pattern), ilike(projects.client, pattern), ilike(projects.category, pattern),
          sql`${projects.year}::text like ${pattern}`,
        );
      }),
    );
    const [rows, [{ total }]] = await Promise.all([
      d.select().from(projects).where(where).orderBy(sql`${projects.year} desc nulls last`, desc(projects.id)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
      d.select({ total: count() }).from(projects).where(where),
    ]);
    return { rows, total };
  });

export const findProject = (id: number) => read(async (d) => (await d.select().from(projects).where(eq(projects.id, id)))[0] ?? null);

export const listDownloads = () => read((d) => d.select().from(downloads).orderBy(desc(downloads.createdAt), desc(downloads.id)));

export const findDownload = (id: number) => read(async (d) => (await d.select().from(downloads).where(eq(downloads.id, id)))[0] ?? null);

/** 사진 저장소 연결 여부. */
export async function canUploadPhotos(): Promise<boolean> {
  await requireAdmin();
  return storageReady();
}

/** 주소창의 page 값 */
export function pageNumber(value: string | string[] | undefined): number {
  return typeof value === "string" && /^[1-9]\d{0,3}$/.test(value) ? Number(value) : 1;
}
