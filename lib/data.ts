import "server-only";
import { desc, eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import projectsSeed from "@/data/projects.json";
import { courts, type Court } from "@/data/courts";
import { downloadsSeed } from "@/data/downloads";
import { db } from "./db";
import { downloads, notices, projects, type Notice, type Project } from "./db/schema";

/** 공개 화면용 조회. 관리자 변경 후에는 updateTag("projects" | "notices" | "downloads")로 갱신한다. */

export type PublicProject = Omit<Project, "createdAt">;

export async function getProjects(): Promise<PublicProject[]> {
  "use cache";
  cacheTag("projects");
  cacheLife("days");
  if (!db) {
    return projectsSeed
      .map(({ id, title, client, period, year, category, images }) => ({
        id, title, client, period, year, category, images,
      }))
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.id - a.id);
  }
  return db
    .select({
      id: projects.id, title: projects.title, client: projects.client, period: projects.period,
      year: projects.year, category: projects.category, images: projects.images,
    })
    .from(projects)
    .orderBy(sql`${projects.year} desc nulls last`, desc(projects.id));
}

export async function getCourts(): Promise<Court[]> {
  return courts;
}

export async function getNotices(): Promise<Notice[]> {
  "use cache";
  cacheTag("notices");
  cacheLife("days");
  if (!db) return [];
  return db.select().from(notices).where(eq(notices.published, true)).orderBy(desc(notices.pinned), desc(notices.createdAt));
}

export async function getNotice(id: number): Promise<Notice | null> {
  return (await getNotices()).find((n) => n.id === id) ?? null;
}

export type PublicDownload = { id: number; title: string; description: string; url: string; fileName: string; size: number; pages: number | null };

export async function getDownloads(): Promise<PublicDownload[]> {
  "use cache";
  cacheTag("downloads");
  cacheLife("days");
  if (!db) return downloadsSeed.map(({ title, description, url, fileName, size, pages }, i) => ({ id: i + 1, title, description, url, fileName, size, pages }));
  return db
    .select({
      id: downloads.id, title: downloads.title, description: downloads.description, url: downloads.url,
      fileName: downloads.fileName, size: downloads.size, pages: downloads.pages,
    })
    .from(downloads)
    .where(eq(downloads.published, true))
    .orderBy(desc(downloads.createdAt), desc(downloads.id));
}
