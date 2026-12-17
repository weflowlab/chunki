import { randomUUID } from "node:crypto";
import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { presignUpload, storageReady } from "@/lib/storage";
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/validation";

const EXTENSION: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const request = z.object({
  type: z.enum(IMAGE_TYPES as [string, ...string[]]),
  size: z.number().int().positive().max(MAX_IMAGE_BYTES),
});

/** 사진은 브라우저에서 저장소로 바로 올라간다. 여기서는 세션을 확인하고 5분짜리 업로드 주소만 발급한다. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "로그인이 필요합니다." }, { status: 401 });
  if (!storageReady()) return Response.json({ error: "사진 저장소가 연결되지 않았습니다." }, { status: 503 });
  const parsed = request.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "사진을 올릴 수 없습니다." }, { status: 400 });
  const { type, size } = parsed.data;
  return Response.json(await presignUpload(`projects/${Date.now()}-${randomUUID().slice(0, 8)}.${EXTENSION[type]}`, type, size));
}
