import { z } from "zod";
import { formatPeriod } from "./period";

/** 브라우저와 서버가 함께 쓰는 입력 규칙. 비밀값을 넣지 않는다. */

export type FormState = { ok: boolean; message: string; errors?: Record<string, string[] | undefined> };

export const INQUIRY_CATEGORIES = ["테니스장 시공", "기타 바닥재 시공", "유지보수", "테니스장 이용", "기타"] as const;
export const PROJECT_CATEGORIES = [
  "테니스장", "다목적구장바닥재", "실내체육관", "실내바닥재", "인조잔디", "인라인스케이트장",
  "다용도탄성바닥재", "우레탄", "육상경기장", "기타",
] as const;

export const MAX_PROJECT_IMAGES = 5;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const FILE_TYPES = ["application/pdf"];
export const MAX_FILE_BYTES = 30 * 1024 * 1024;

/** 받침이 있으면 "을", 없으면 "를" (예: 이름을, 연락처를) */
const objectParticle = (word: string) => {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  return code >= 0 && code < 11172 && code % 28 === 0 ? "를" : "을";
};
const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label}${objectParticle(label)} 입력해 주세요.`).max(max, `${max}자 이내로 입력해 주세요.`);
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
    .min(1, "연락처를 입력해 주세요.")
    .regex(/^[\d+\-() .]{8,20}$/, "연락처를 숫자로 정확히 입력해 주세요.")
    .refine((v) => v.replace(/\D/g, "").length >= 8, "연락처를 숫자로 정확히 입력해 주세요."),
  category: z.enum(INQUIRY_CATEGORIES, "문의 분야를 선택해 주세요."),
  message: z.string().transform((v) => v.replace(/\r\n?/g, "\n").trim()).pipe(z.string().max(3000, "3000자 이내로 입력해 주세요.")),
  consent: z.literal("on", "개인정보 수집·이용에 동의해 주세요."),
});

export const noticeSchema = z.object({
  title: text("제목", 100),
  body: longText("내용", 20_000),
  pinned: checkbox,
  published: checkbox,
});

/** 옛 사이트에서 옮긴 사진이거나, 관리자 화면에서 올린 사진(https)인지 형식만 본다. 저장소 주소 확인은 서버에서 한다. */
const imageUrl = z.string().max(500).refine(
  (value) => /^\/images\/projects\/[\w-]+\.webp$/.test(value) || /^https:\/\/[^\s]+\/projects\/[\w-]+\.(jpg|png|webp)$/.test(value),
  "사용할 수 없는 사진 주소가 있습니다.",
);

export const projectSchema = z.object({
  title: text("공사명", 150),
  client: optionalText(100),
  period: optionalText(100).transform(formatPeriod),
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

/** 자료실 파일 주소: public 폴더의 기존 파일이거나 관리자 화면에서 올린 PDF(https). 저장소 주소 확인은 서버에서 한다. */
const fileUrl = z.string().min(1, "파일을 올려 주세요.").max(500).refine(
  (value) => /^\/files\/[\w/-]+\.pdf$/.test(value) || /^https:\/\/[^\s]+\/files\/[\w-]+\.pdf$/.test(value),
  "사용할 수 없는 파일 주소입니다.",
);

export const downloadSchema = z.object({
  title: text("제목", 100),
  description: optionalText(300),
  url: fileUrl,
  fileName: z.string().trim().min(1, "파일을 올려 주세요.").max(200),
  size: z.coerce.number().int().positive("파일을 올려 주세요.").max(MAX_FILE_BYTES),
  pages: z
    .string()
    .trim()
    .regex(/^(\d{1,4})?$/, "쪽수는 숫자로 입력해 주세요.")
    .transform((v) => (v ? Number(v) : null)),
  published: checkbox,
});

/** SNS 링크 주소. 비우면 홈페이지에서 아이콘을 숨긴다. */
const socialUrl = z.string().trim().max(500, "500자 이내로 입력해 주세요.").refine(
  (value) => !value || /^https?:\/\/[^\s]+\.[^\s]+$/.test(value),
  "https://로 시작하는 주소를 입력해 주세요.",
);

export const socialSchema = z.object({ instagram: socialUrl.default(""), blog: socialUrl.default("") });

export const licenseSchema = z.object({
  name: text("업종", 50),
  number: optionalText(50),
  registeredOn: optionalText(30),
  issuer: optionalText(50),
  published: checkbox,
});

/** 인증서 이미지: public 폴더의 기존 이미지이거나 관리자 화면에서 올린 사진(https). 저장소 주소 확인은 서버에서 한다. */
const certificateImage = z.string().min(1, "인증서 이미지를 올려 주세요.").max(500).refine(
  (value) => /^\/images\/certificates\/[\w-]+\.webp$/.test(value) || /^https:\/\/[^\s]+\/projects\/[\w-]+\.(jpg|png|webp)$/.test(value),
  "사용할 수 없는 이미지 주소입니다.",
);
const pixels = z.coerce.number().int().positive("인증서 이미지를 올려 주세요.").max(20_000);

export const certificateSchema = z.object({
  groupName: text("분류", 30),
  title: text("제목", 100),
  subject: optionalText(200),
  holder: optionalText(100),
  issuer: optionalText(100),
  number: optionalText(100),
  period: optionalText(100),
  image: certificateImage,
  width: pixels,
  height: pixels,
  published: checkbox,
});

/** 입력 오류를 화면에 표시할 형태로 바꾼다. */
export function invalid(error: z.ZodError): FormState {
  return {
    ok: false,
    // 오류는 각 입력칸 아래에만 표시한다.
    message: "",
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
