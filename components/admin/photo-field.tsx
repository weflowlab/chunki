"use client";

import Image from "next/image";
import { useState, type ChangeEvent } from "react";
import { compressImage } from "./compress-image";
import { IMAGE_TYPES, MAX_IMAGE_BYTES, MAX_PROJECT_IMAGES } from "@/lib/validation";

const small = "min-h-11 flex-1 px-1 text-sm font-semibold";

/** 사진은 브라우저에서 저장소로 바로 올리고, 저장 버튼을 누를 때 주소 목록만 서버로 보낸다. */
export function PhotoField({ initial, canUpload, error, onUploading }: { initial: string[]; canUpload: boolean; error?: string[]; onUploading: (value: boolean) => void }) {
  const [images, setImages] = useState(initial);
  const [progress, setProgress] = useState("");
  const [problem, setProblem] = useState("");

  async function add(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);
    input.value = "";
    const problems: string[] = [];
    const valid = files.filter((file) => {
      if (!IMAGE_TYPES.includes(file.type)) problems.push(`${file.name}: JPG, PNG, WebP 사진만 올릴 수 있습니다.`);
      else return true;
      return false;
    });
    const room = MAX_PROJECT_IMAGES - images.length;
    if (valid.length > room) problems.push(`사진은 ${MAX_PROJECT_IMAGES}장까지 등록할 수 있어 ${valid.length - room}장은 제외했습니다.`);
    const queue = valid.slice(0, room);

    onUploading(true);
    for (const [i, file] of queue.entries()) {
      setProgress(`사진 ${queue.length}장 중 ${i + 1}번째를 올리고 있습니다.`);
      try {
        const photo = await compressImage(file);
        if (photo.file.size > MAX_IMAGE_BYTES) {
          problems.push(`${file.name}: 줄여도 10MB가 넘어 올릴 수 없습니다.`);
          continue;
        }
        const ticket = await fetch("/admin/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: photo.type, size: photo.file.size }),
        });
        if (!ticket.ok) throw new Error("ticket");
        const { uploadUrl, url } = (await ticket.json()) as { uploadUrl: string; url: string };
        const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": photo.type }, body: photo.file });
        if (!put.ok) throw new Error("upload");
        setImages((list) => [...list, url]);
      } catch {
        problems.push(`${file.name}: 올리지 못했습니다. 다시 시도하거나 로그인 상태를 확인해 주세요.`);
      }
    }
    onUploading(false);
    setProgress("");
    setProblem(problems.join("\n"));
  }

  return (
    <fieldset>
      <legend className="mb-2 text-[15px] font-semibold">사진 <span className="font-normal text-muted">({images.length}/{MAX_PROJECT_IMAGES})</span></legend>
      {images.length > 0 && (
        <ul className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((src, i) => (
            <li key={src} className="border border-line">
              <input type="hidden" name="images" value={src} />
              <div className="relative aspect-[4/3] bg-mist">
                <Image src={src} alt={`등록한 사진 ${i + 1}`} fill unoptimized sizes="300px" className="object-cover" />
                {i === 0 && <span className="absolute top-0 left-0 bg-navy px-2 py-1 text-xs font-semibold text-white">대표 사진</span>}
              </div>
              <div className="flex divide-x divide-line">
                {i > 0 && <button type="button" onClick={() => setImages([src, ...images.filter((s) => s !== src)])} className={small}>대표로</button>}
                <button type="button" aria-label={`사진 ${i + 1} 제거`} onClick={() => setImages(images.filter((s) => s !== src))} className={`${small} text-[#b02222]`}>제거</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {canUpload ? (
        <label className={`flex min-h-24 items-center justify-center border border-dashed border-[#8a91a6] px-4 text-center font-semibold text-navy focus-within:outline-3 focus-within:outline-court-light ${progress || images.length >= MAX_PROJECT_IMAGES ? "opacity-50" : "cursor-pointer hover:bg-mist"}`}>
          <input type="file" multiple accept={IMAGE_TYPES.join(",")} disabled={Boolean(progress) || images.length >= MAX_PROJECT_IMAGES} onChange={add} className="sr-only" />
          {progress || "사진 선택하기"}
        </label>
      ) : (
        <p className="border border-line bg-mist px-5 py-4 text-[15px]">사진 저장소가 연결되지 않아 지금은 새 사진을 올릴 수 없습니다. 다른 항목은 그대로 저장할 수 있습니다.</p>
      )}
      <p className="mt-2 text-sm text-muted">JPG, PNG, WebP 형식. 올릴 때 가로 1600px 이하로 자동으로 줄입니다. 추가하거나 제거한 사진은 저장을 눌러야 반영됩니다.</p>
      {(problem || error) && <p role="alert" className="mt-2 text-sm font-medium whitespace-pre-line text-[#c62828]">{problem || error?.[0]}</p>}
    </fieldset>
  );
}
