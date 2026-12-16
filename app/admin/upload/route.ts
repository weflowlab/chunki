import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { isAdmin } from "@/lib/auth";
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/validation";

/** 사진은 브라우저에서 저장소로 바로 올라간다. 여기서는 세션을 확인하고 업로드 허가만 발급한다. */
export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "로그인이 필요합니다." }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return Response.json({ error: "사진 저장소가 연결되지 않았습니다." }, { status: 503 });
  }
  try {
    const body = (await request.json()) as HandleUploadBody;
    const result = await handleUpload({
      request,
      body,
      onBeforeGenerateToken: async (pathname) => {
        if (!/^projects\/[\w-]+\.(jpg|png|webp)$/.test(pathname)) throw new Error("invalid pathname");
        return { allowedContentTypes: IMAGE_TYPES, maximumSizeInBytes: MAX_IMAGE_BYTES, addRandomSuffix: true };
      },
    });
    return Response.json(result);
  } catch {
    return Response.json({ error: "사진을 올릴 수 없습니다." }, { status: 400 });
  }
}
