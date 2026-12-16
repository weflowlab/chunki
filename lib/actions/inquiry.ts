"use server";

import { db } from "@/lib/db";
import { inquiries } from "@/lib/db/schema";
import { logError } from "@/lib/actions/log";
import { takeAttempt } from "@/lib/rate-limit";
import { SITE } from "@/lib/site";
import { inquirySchema, invalid, type FormState } from "@/lib/validation";

const failed: FormState = {
  ok: false,
  message: `문의를 접수하지 못했습니다. 번거로우시겠지만 ${SITE.tel}로 전화해 주세요.`,
};

export async function submitInquiry(formData: FormData): Promise<FormState> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error);
  // 사람에게는 보이지 않는 칸. 자동 입력 프로그램만 채운다.
  if (formData.get("contact_url")) return failed;
  if (!db) return failed;

  const { name, phone, email, category, message } = parsed.data;
  try {
    if (!(await takeAttempt("contact"))) {
      return { ok: false, message: `짧은 시간에 여러 번 접수되었습니다. 잠시 후 다시 보내시거나 ${SITE.tel}로 전화해 주세요.` };
    }
    await db.insert(inquiries).values({ name, phone, email, category, message });
  } catch (error) {
    logError("inquiry", error);
    return failed;
  }
  return { ok: true, message: "문의가 접수되었습니다." };
}
