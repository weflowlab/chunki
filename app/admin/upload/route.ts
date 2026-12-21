import { randomUUID } from "node:crypto";
import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { presignUpload, storageReady } from "@/lib/storage";
import { FILE_TYPES, IMAGE_TYPES, MAX_FILE_BYTES, MAX_IMAGE_BYTES } from "@/lib/validation";

const EXTENSION: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };
const request = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("image"), type: z.enum(IMAGE_TYPES as [string, ...string[]]), size: z.number().int().positive().max(MAX_IMAGE_BYTES) }),
  z.object({ kind: z.literal("file"), type: z.enum(FILE_TYPES as [string, ...string[]]), size: z.number().int().positive().max(MAX_FILE_BYTES) }),
]);

/** 사진과 자료실 파일은 브라우저에서 저장소로 바로 올라간다. 여기서는 세션을 확인하고 5분짜리 업로드 주소만 발급한다. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "로그인이 필요합니다." }, { status: 401 });
  if (!storageReady()) return Response.json({ error: "파일 저장소가 연결되지 않았습니다." }, { status: 503 });
  const body = await req.json().catch(() => null);
  const parsed = request.safeParse(body && typeof body === "object" && !("kind" in body) ? { ...body, kind: "image" } : body);
  if (!parsed.success) return Response.json({ error: "파일을 올릴 수 없습니다." }, { status: 400 });
  const { kind, type, size } = parsed.data;
  const folder = kind === "file" ? "files" : "projects";
  return Response.json(await presignUpload(`${folder}/${Date.now()}-${randomUUID().slice(0, 8)}.${EXTENSION[type]}`, type, size));
}
