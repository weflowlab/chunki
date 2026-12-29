import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "chunki_admin";
/** 쿠키는 관리자 경로에서만 전송된다. 사진 업로드 route도 /admin 아래에 있다. */
const COOKIE_PATH = "/admin";
const SESSION_SECONDS = 60 * 60 * 12;
const CLAIMS = { issuer: "chunki", audience: "admin" };

/** 로그인을 허용할 수 없는 설정 문제. 문제가 없으면 null. 기본 비밀번호는 두지 않는다. */
export function getAuthProblem(): string | null {
  const { ADMIN_PASSWORD = "", SESSION_SECRET = "" } = process.env;
  if (!ADMIN_PASSWORD) return "관리자 비밀번호(ADMIN_PASSWORD)가 설정되지 않았습니다.";
  if (ADMIN_PASSWORD.length < 12) return "관리자 비밀번호(ADMIN_PASSWORD)는 12자 이상이어야 합니다.";
  if (!SESSION_SECRET) return "로그인 서명 키(SESSION_SECRET)가 설정되지 않았습니다.";
  if (SESSION_SECRET.length < 32) return "로그인 서명 키(SESSION_SECRET)는 32자 이상이어야 합니다.";
  return null;
}

/** 비밀번호를 서명 키에 섞어, 비밀번호를 바꾸면 기존 로그인이 모두 풀리게 한다. */
function signingKey() {
  return createHmac("sha256", process.env.SESSION_SECRET!).update(`session:${process.env.ADMIN_PASSWORD}`).digest();
}

export function passwordMatches(input: string): boolean {
  if (getAuthProblem()) return false;
  const digest = (value: string) => createHmac("sha256", process.env.SESSION_SECRET!).update(value).digest();
  return timingSafeEqual(digest(input), digest(process.env.ADMIN_PASSWORD!));
}

export async function createSessionToken(): Promise<string> {
  return new SignJWT()
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(CLAIMS.issuer)
    .setAudience(CLAIMS.audience)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(signingKey());
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token || getAuthProblem()) return false;
  try {
    // jose가 만료 확인에 현재 시각(new Date())을 쓴다. 미리 그리는 중에는 여기서 멈추고 실제 요청 때만 확인한다.
    await io();
    await jwtVerify(token, signingKey(), { ...CLAIMS, algorithms: ["HS256"], requiredClaims: ["exp"] });
    return true;
  } catch {
    return false;
  }
}

/** 서버 액션과 route에서 사용. 화면 표시 여부와 무관하게 매번 호출한다. */
export async function isAdmin(): Promise<boolean> {
  return verifySessionToken((await cookies()).get(COOKIE)?.value);
}

/** 관리자 화면 조회용. 로그인하지 않았으면 로그인 화면으로 보낸다. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function startSession(): Promise<void> {
  (await cookies()).set(COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: COOKIE_PATH });
}
