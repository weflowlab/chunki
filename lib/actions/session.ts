"use server";

import { logError } from "@/lib/actions/log";
import { endSession, getAuthProblem, passwordMatches, startSession } from "@/lib/auth";
import { clearAttempts, takeAttempt } from "@/lib/rate-limit";
import type { FormState } from "@/lib/validation";

export async function login(formData: FormData): Promise<FormState> {
  const problem = getAuthProblem();
  if (problem) return { ok: false, message: problem };
  const password = formData.get("password");
  if (typeof password !== "string" || !password || password.length > 200) {
    return { ok: false, message: "비밀번호를 입력해 주세요." };
  }
  try {
    if (!(await takeAttempt("login"))) {
      return { ok: false, message: "로그인 시도가 너무 많습니다. 15분 뒤에 다시 시도해 주세요." };
    }
    if (!passwordMatches(password)) return { ok: false, message: "비밀번호가 맞지 않습니다." };
    await clearAttempts("login");
  } catch (error) {
    // 시도 횟수를 확인할 수 없으면 로그인을 허용하지 않는다.
    logError("login", error);
    return { ok: false, message: "데이터베이스에 연결하지 못해 로그인할 수 없습니다. 잠시 후 다시 시도해 주세요." };
  }
  await startSession();
  return { ok: true, message: "" };
}

export async function logout(): Promise<void> {
  await endSession();
}
