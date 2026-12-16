import "server-only";
import { createHmac } from "node:crypto";
import { and, count, eq, gte, lt } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "./db";
import { attempts } from "./db/schema";

type Scope = "login" | "contact";
const LIMITS: Record<Scope, { max: number; windowMs: number }> = {
  login: { max: 5, windowMs: 15 * 60_000 },
  contact: { max: 5, windowMs: 60 * 60_000 },
};
/** 이보다 오래된 기록은 새 시도가 있을 때 지운다. */
const KEEP_MS = 24 * 60 * 60_000;

/** DB가 없을 때만 쓰는 임시 기록(서버 인스턴스별). */
const memory = new Map<string, number[]>();

/** IP 원문 대신 비밀키로 해시한 값만 저장한다. */
export function hashKey(scope: Scope, ip: string): string {
  const secret = process.env.SESSION_SECRET || process.env.DATABASE_URL || "local";
  return `${scope}:${createHmac("sha256", secret).update(ip).digest("hex")}`;
}

async function requestKey(scope: Scope) {
  const h = await headers();
  // Vercel은 두 헤더를 직접 덮어쓰므로 방문자가 위조할 수 없다.
  return hashKey(scope, h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown");
}

/** 시도를 기록하고 허용 여부를 돌려준다. DB 오류는 그대로 던진다(호출한 쪽에서 거부 처리). */
export async function takeAttempt(scope: Scope): Promise<boolean> {
  const key = await requestKey(scope);
  const { max, windowMs } = LIMITS[scope];
  const now = Date.now();

  if (!db) {
    const recent = (memory.get(key) ?? []).filter((t) => t > now - windowMs);
    const allowed = recent.length < max;
    if (allowed) recent.push(now);
    if (memory.size > 5000) memory.clear();
    memory.set(key, recent);
    return allowed;
  }

  // 먼저 기록한 뒤 세어야 동시에 여러 번 보내도 제한을 넘지 못한다.
  const [row] = await db.insert(attempts).values({ key }).returning({ id: attempts.id });
  const [{ n }] = await db
    .select({ n: count() })
    .from(attempts)
    .where(and(eq(attempts.key, key), gte(attempts.createdAt, new Date(now - windowMs))));
  await db.delete(attempts).where(lt(attempts.createdAt, new Date(now - KEEP_MS)));
  if (n <= max) return true;
  // 거부된 시도는 남기지 않아 제한 시간이 계속 늘어나지 않게 한다.
  await db.delete(attempts).where(eq(attempts.id, row.id));
  return false;
}

export async function clearAttempts(scope: Scope): Promise<void> {
  const key = await requestKey(scope);
  memory.delete(key);
  if (db) await db.delete(attempts).where(eq(attempts.key, key));
}
