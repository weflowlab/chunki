"use client";

import Image from "next/image";
import { useState, type ChangeEvent } from "react";
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/validation";

type Stored = { image: string; width: number; height: number };

/** 그림의 가로·세로 크기. 홈페이지에서 비율을 맞춰 보여 주는 데 쓴다. */
function measure(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      reject(new Error("image"));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

/** 인증서 이미지 한 장을 브라우저에서 저장소로 바로 올리고, 저장 버튼을 누를 때 주소와 크기만 서버로 보낸다. */
export function CertificateImageField({ initial, canUpload, error, onUploading }: { initial?: Stored; canUpload: boolean; error?: string[]; onUploading: (value: boolean) => void }) {
  const [stored, setStored] = useState<Stored | undefined>(initial);
  const [progress, setProgress] = useState("");
  const [problem, setProblem] = useState("");

  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    if (!IMAGE_TYPES.includes(file.type)) return setProblem(`${file.name}: JPG, PNG, WebP 이미지만 올릴 수 있습니다.`);
    if (file.size > MAX_IMAGE_BYTES) return setProblem(`${file.name}: 10MB보다 큰 이미지는 올릴 수 없습니다.`);
    setProblem("");
    setProgress("이미지를 올리고 있습니다.");
    onUploading(true);
    try {
      const size = await measure(file);
      const ticket = await fetch("/admin/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "image", type: file.type, size: file.size }),
      });
      if (!ticket.ok) throw new Error("ticket");
      const { uploadUrl, url } = (await ticket.json()) as { uploadUrl: string; url: string };
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("upload");
      setStored({ image: url, ...size });
    } catch {
      setProblem(`${file.name}: 올리지 못했습니다. 다시 시도하거나 로그인 상태를 확인해 주세요.`);
    }
    onUploading(false);
    setProgress("");
  }

  return (
    <fieldset>
      <legend className="mb-2 text-[15px] font-semibold">인증서 이미지 <span className="text-[#d32f2f]" aria-hidden="true">*</span></legend>
      {stored && (
        <div className="mb-4 w-40 border border-line bg-white p-1">
          <input type="hidden" name="image" value={stored.image} />
          <input type="hidden" name="width" value={stored.width} />
          <input type="hidden" name="height" value={stored.height} />
          <Image src={stored.image} alt="등록한 인증서 이미지" width={stored.width} height={stored.height} unoptimized className="h-auto w-full" />
        </div>
      )}
      {canUpload ? (
        <label className={`flex min-h-24 items-center justify-center border border-dashed border-[#8a91a6] px-4 text-center font-semibold text-navy focus-within:outline-3 focus-within:outline-court-light ${progress ? "opacity-50" : "cursor-pointer hover:bg-mist"}`}>
          <input type="file" accept={IMAGE_TYPES.join(",")} disabled={Boolean(progress)} onChange={pick} className="sr-only" />
          {progress || (stored ? "다른 이미지로 바꾸기" : "이미지 선택하기")}
        </label>
      ) : (
        <p className="border border-line bg-mist px-5 py-4 text-[15px]">사진 저장소가 연결되지 않아 지금은 새 이미지를 올릴 수 없습니다. 다른 항목은 그대로 저장할 수 있습니다.</p>
      )}
      <p className="mt-2 text-sm text-muted">JPG, PNG, WebP 형식, 10MB까지. 개인정보(주민번호, 생년월일, 개인 주소 등)는 가린 뒤 올려 주세요. 바꾼 이미지는 저장을 눌러야 반영됩니다.</p>
      {(problem || error) && <p role="alert" className="mt-2 text-sm font-medium text-[#c62828]">{problem || error?.[0]}</p>}
    </fieldset>
  );
}
