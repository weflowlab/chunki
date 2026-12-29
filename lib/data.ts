import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import projectsSeed from "@/data/projects.json";
import { courts, type Court } from "@/data/courts";
import { certificatesSeed, licensesSeed } from "@/data/certificates";
import { downloadsSeed } from "@/data/downloads";
import { compareNewest } from "./period";
import { db } from "./db";
import { newestFirst } from "./db/project-order";
import { certificates, downloads, licenses, notices, projects, settings, type Notice, type Project } from "./db/schema";
import { DEFAULT_SOCIAL_LINKS, SOCIAL_LINKS, type SocialLinks } from "./social";

/** 공개 화면용 조회. 관리자 변경 후에는 updateTag("projects" | "notices" | "downloads" | "certificates")로 갱신한다. */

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
      .sort(compareNewest);
  }
  return db
    .select({
      id: projects.id, title: projects.title, client: projects.client, period: projects.period,
      year: projects.year, category: projects.category, images: projects.images,
    })
    .from(projects)
    .orderBy(...newestFirst);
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

export type PublicLicense = { id: number; name: string; number: string; registeredOn: string; issuer: string };
export type PublicCertificate = {
  id: number; title: string; subject: string; holder: string; issuer: string; number: string; period: string;
  image: string; width: number; height: number;
};
export type CertificateGroup = { title: string; docs: PublicCertificate[] };

/** 면허·인증 페이지 내용. 인증 자료는 분류별로 묶고, 분류는 그 안의 첫 자료 순서대로 놓는다. */
/** 푸터의 SNS 링크. 관리자 화면에 저장한 주소를 쓰고, 저장한 적 없는 항목은 처음 넣어 둔 주소를 쓴다. */
export async function getSocialLinks(): Promise<SocialLinks> {
  "use cache";
  cacheTag("settings");
  cacheLife("days");
  if (!db) return DEFAULT_SOCIAL_LINKS;
  const rows = await db.select({ key: settings.key, value: settings.value }).from(settings);
  const saved = new Map(rows.map((r) => [r.key, r.value]));
  return Object.fromEntries(SOCIAL_LINKS.map(({ key }) => [key, saved.get(key) ?? DEFAULT_SOCIAL_LINKS[key]])) as SocialLinks;
}

export async function getCertificatePage(): Promise<{ licenses: PublicLicense[]; groups: CertificateGroup[] }> {
  "use cache";
  cacheTag("certificates");
  cacheLife("days");
  const [licenseRows, docRows] = db
    ? await Promise.all([
        db
          .select({ id: licenses.id, name: licenses.name, number: licenses.number, registeredOn: licenses.registeredOn, issuer: licenses.issuer })
          .from(licenses)
          .where(eq(licenses.published, true))
          .orderBy(asc(licenses.sortOrder), asc(licenses.id)),
        db
          .select({
            id: certificates.id, groupName: certificates.groupName, title: certificates.title, subject: certificates.subject,
            holder: certificates.holder, issuer: certificates.issuer, number: certificates.number, period: certificates.period,
            image: certificates.image, width: certificates.width, height: certificates.height,
          })
          .from(certificates)
          .where(eq(certificates.published, true))
          .orderBy(asc(certificates.sortOrder), asc(certificates.id)),
      ])
    : [licensesSeed.map((l, i) => ({ id: i + 1, ...l })), certificatesSeed.map((doc, i) => ({ id: i + 1, ...doc }))];

  const groups: CertificateGroup[] = [];
  for (const { groupName, ...doc } of docRows) {
    const group = groups.find((g) => g.title === groupName) ?? groups[groups.push({ title: groupName, docs: [] }) - 1];
    group.docs.push({
      id: doc.id, title: doc.title, subject: doc.subject, holder: doc.holder, issuer: doc.issuer, number: doc.number,
      period: doc.period, image: doc.image, width: doc.width, height: doc.height,
    });
  }
  return {
    licenses: licenseRows.map(({ id, name, number, registeredOn, issuer }) => ({ id, name, number, registeredOn, issuer })),
    groups,
  };
}
