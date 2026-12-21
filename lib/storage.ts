import "server-only";
import { DeleteObjectsCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/** 관리자가 올린 사진을 보관하는 Neon Object Storage 버킷 (public_read). */
const endpoint = process.env.AWS_ENDPOINT_URL_S3?.replace(/\/+$/, "");
const bucket = process.env.NEON_BUCKET;
const configured = Boolean(endpoint && bucket && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY);

const client = configured
  ? new S3Client({
      endpoint,
      region: process.env.AWS_REGION || "us-east-1",
      forcePathStyle: true,
      // 최신 SDK는 서명 주소에 빈 본문 체크섬을 넣어 실제 업로드를 거부하게 만든다.
      requestChecksumCalculation: "WHEN_REQUIRED",
      credentials: { accessKeyId: process.env.AWS_ACCESS_KEY_ID!, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY! },
    })
  : null;

const prefix = configured ? `${endpoint}/${bucket}/` : null;

export const storageReady = () => client !== null;

/** 우리 버킷에 있는 사진(projects/)·자료실 파일(files/) 주소인지 */
export const isStoredUrl = (url: string) => prefix !== null && (url.startsWith(prefix + "projects/") || url.startsWith(prefix + "files/"));
export const isStoredFileUrl = (url: string) => prefix !== null && url.startsWith(prefix + "files/");

/** 브라우저가 사진이나 파일 하나를 바로 올릴 수 있는 5분짜리 주소와, 올린 뒤의 공개 주소 */
export async function presignUpload(key: string, contentType: string, size: number) {
  if (!client) throw new Error("storage not configured");
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
    ContentLength: size,
  });
  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300, signableHeaders: new Set(["content-type", "content-length"]) });
  return { uploadUrl, url: prefix + key };
}

export async function deleteStored(urls: string[]) {
  const keys = urls.filter(isStoredUrl).map((url) => url.slice(prefix!.length));
  if (!client || !keys.length) return;
  await client.send(new DeleteObjectsCommand({ Bucket: bucket, Delete: { Objects: keys.map((Key) => ({ Key })) } }));
}
