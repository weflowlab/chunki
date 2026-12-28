/**
 * 관리자에서 올리는 사진을 브라우저에서 줄인다.
 * 사이트는 Vercel 이미지 변환을 끈 상태(next.config의 images.unoptimized)라 저장소에 올린 파일이 방문자에게 그대로 나간다.
 * 그래서 폰 사진 원본(수 MB) 대신 가로 1600px 이하 WebP로 바꿔 올린다.
 */
const MAX_WIDTH = 1600;
const QUALITY = 0.82;

export type CompressedImage = { file: Blob; type: string; width: number; height: number };

export async function compressImage(file: File): Promise<CompressedImage> {
  // createImageBitmap은 폰 사진의 회전 정보(EXIF)를 반영해 바로 세운 그림을 준다.
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const encode = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY));
  // WebP로 만들지 못하는 브라우저(옛 Safari)는 PNG를 돌려주므로 그때는 JPG로 만든다.
  let blob = await encode("image/webp");
  if (blob?.type !== "image/webp") blob = await encode("image/jpeg");
  if (!blob) throw new Error("encode");

  // 이미 작고 가벼운 그림은 다시 압축하면 오히려 커질 수 있다. 크기를 줄이지 않았다면 더 가벼운 쪽을 쓴다.
  if (scale === 1 && file.size <= blob.size) return { file, type: file.type, width, height };
  return { file: blob, type: blob.type, width, height };
}
