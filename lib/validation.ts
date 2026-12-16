import { z } from "zod";

/** 브라우저와 서버가 함께 쓰는 입력 규칙. 비밀값을 넣지 않는다. */

export type FormState = { ok: boolean; message: string; errors?: Record<string, string[] | undefined> };

export const INQUIRY_CATEGORIES = ["테니스장 시공", "기타 바닥재 시공", "유지보수", "테니스장 이용", "기타"] as const;
export const PROJECT_CATEGORIES = [
  "테니스장", "다목적구장바닥재", "실내체육관", "실내바닥재", "인조잔디", "인라인스케이트장",
  "다용도탄성바닥재", "우레탄", "육상경기장", "기타",
] as const;

export const MAX_PROJECT_IMAGES = 10;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label} 항목을 입력해 주세요.`).max(max, `${max}자 이내로 입력해 주세요.`);
const optionalText = (max: number) => z.string().trim().max(max, `${max}자 이내로 입력해 주세요.`).default("");
const longText = (label: string, max: number) =>
  z.string().transform((v) => v.replace(/\r\n?/g, "\n")).pipe(text(label, max));
const checkbox = z.literal("on").optional().transform((v) => v === "on");

export const idSchema = z.coerce.number().int().positive().max(2_147_483_647);

/** 주소창이나 폼에서 온 번호. 올바르지 않으면 null. */
export function parseId(value: unknown): number | null {
  return typeof value === "string" && /^[1-9]\d{0,9}$/.test(value) ? (idSchema.safeParse(value).data ?? null) : null;
}

export const inquirySchema = z.object({
  name: text("이름", 50),
  phone: z
    .string()
    .trim()
    .regex(/^[\d+\-() .]{8,20}$/, "연락처를 숫자로 정확히 입력해 주세요.")
    .refine((v) => v.replace(/\D/g, "").length >= 8, "연락처를 숫자로 정확히 입력해 주세요."),
  email: z.union([z.literal(""), z.email("이메일 주소를 확인해 주세요.").max(200)], "이메일 주소를 확인해 주세요."),
  category: z.enum(INQUIRY_CATEGORIES, "문의 분야를 선택해 주세요."),
  message: longText("문의 내용", 3000),
  consent: z.literal("on", "개인정보 수집·이용에 동의해 주세요."),
});

export const noticeSchema = z.object({
  title: text("제목", 100),
  body: longText("내용", 20_000),
  pinned: checkbox,
  published: checkbox,
});

const imageUrl = z.string().max(500).refine((value) => {
  if (/^\/images\/projects\/[\w-]+\.webp$/.test(value)) return true;
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return url.protocol === "https:" && url.hostname.endsWith(".public.blob.vercel-storage.com");
}, "사용할 수 없는 사진 주소가 있습니다.");

export const projectSchema = z.object({
  title: text("공사명", 150),
  client: optionalText(100),
  period: optionalText(100),
  year: z
    .string()
    .trim()
    .regex(/^((19|20)\d{2})?$/, "연도는 2024처럼 네 자리 숫자로 입력해 주세요.")
    .transform((v) => (v ? Number(v) : null)),
  category: text("분야", 30),
  images: z
    .array(imageUrl, "사진 정보를 확인해 주세요.")
    .max(MAX_PROJECT_IMAGES, `사진은 ${MAX_PROJECT_IMAGES}장까지 등록할 수 있습니다.`),
});

/** 입력 오류를 화면에 표시할 형태로 바꾼다. */
export function invalid(error: z.ZodError): FormState {
  return {
    ok: false,
    message: "입력한 내용을 확인해 주세요.",
    errors: z.flattenError(error).fieldErrors as Record<string, string[] | undefined>,
  };
}

/** /contact?category=제품명 을 문의 분야와 내용으로 바꾼다. */
export function inquiryPrefill(raw: string | string[] | undefined): { category: string; message: string } {
  const value = (Array.isArray(raw) ? raw[0] : raw)?.replace(/\s+/g, " ").trim().slice(0, 40) ?? "";
  if (!value) return { category: "", message: "" };
  if ((INQUIRY_CATEGORIES as readonly string[]).includes(value)) return { category: value, message: "" };
  return {
    category: /테니스|deco\s*turf|데코\s*터프/i.test(value) ? "테니스장 시공" : "기타 바닥재 시공",
    message: `${value} 시공 관련 문의입니다.\n`,
  };
}
