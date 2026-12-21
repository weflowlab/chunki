import "server-only";
import { lt, sql } from "drizzle-orm";
import { db } from "./db";
import { inquiries } from "./db/schema";

/** 처리 완료 후 1년이 지난 문의를 삭제한다(개인정보처리방침의 보유기간). 매일 /api/cron/cleanup에서 실행한다. */
export async function deleteExpiredInquiries(): Promise<number> {
  if (!db) throw new Error("DATABASE_URL이 없습니다.");
  const rows = await db.delete(inquiries).where(lt(inquiries.completedAt, sql`now() - interval '1 year'`)).returning({ id: inquiries.id });
  return rows.length;
}
