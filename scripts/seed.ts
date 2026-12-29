/** 초기 데이터 입력: npm run db:seed (이미 데이터가 있는 표는 건너뜀) */
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { count, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { certificatesSeed, licensesSeed } from "../data/certificates";
import { downloadsSeed } from "../data/downloads";
import projectsSeed from "../data/projects.json";
import { certificates, downloads, licenses, projects, settings } from "../lib/db/schema";
import { DEFAULT_SOCIAL_LINKS } from "../lib/social";

config({ path: ".env.local", quiet: true });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL이 없습니다. .env.local을 확인하세요.");
const db = drizzle(neon(process.env.DATABASE_URL));

async function main() {
  const [{ n: projectCount }] = await db.select({ n: count() }).from(projects);
  if (projectCount === 0) {
    const rows = projectsSeed.map(({ id, title, client, period, year, category, images }) => ({
      id, title, client, period, year, category, images,
    }));
    await db.insert(projects).values(rows);
    await db.execute(sql`select setval(pg_get_serial_sequence('projects','id'), (select max(id) from projects))`);
  }
  console.log(`시공실적 ${projectCount || projectsSeed.length}건`);

  const [{ n: downloadCount }] = await db.select({ n: count() }).from(downloads);
  if (downloadCount === 0) await db.insert(downloads).values(downloadsSeed);
  console.log(`자료실 ${downloadCount || downloadsSeed.length}건`);

  const [{ n: licenseCount }] = await db.select({ n: count() }).from(licenses);
  if (licenseCount === 0) await db.insert(licenses).values(licensesSeed);
  console.log(`공사업 면허 ${licenseCount || licensesSeed.length}건`);

  const [{ n: certificateCount }] = await db.select({ n: count() }).from(certificates);
  if (certificateCount === 0) await db.insert(certificates).values(certificatesSeed);
  console.log(`인증·시험 자료 ${certificateCount || certificatesSeed.length}건`);

  const rows = Object.entries(DEFAULT_SOCIAL_LINKS).map(([key, value]) => ({ key, value }));
  await db.insert(settings).values(rows).onConflictDoNothing();
  console.log("SNS 링크 기본값 확인");
}
main();
