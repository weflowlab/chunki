"use client";

import { useState, type ChangeEvent } from "react";
import { FILE_TYPES, MAX_FILE_BYTES } from "@/lib/validation";
import { formatBytes } from "./format";

type Stored = { url: string; fileName: string; size: number };

/** PDF 한 개를 브라우저에서 저장소로 바로 올리고, 저장 버튼을 누를 때 주소·이름·크기만 서버로 보낸다. */
export function FileField({ initial, canUpload, error, onUploading }: { initial?: Stored; canUpload: boolean; error?: string[]; onUploading: (value: boolean) => void }) {
  const [file, setFile] = useState<Stored | undefined>(initial);
  const [progress, setProgress] = useState("");
  const [problem, setProblem] = useState("");

  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const chosen = input.files?.[0];
    input.value = "";
    if (!chosen) return;
    if (!FILE_TYPES.includes(chosen.type)) return setProblem(`${chosen.name}: PDF 파일만 올릴 수 있습니다.`);
    if (chosen.size > MAX_FILE_BYTES) return setProblem(`${chosen.name}: 30MB보다 큰 파일은 올릴 수 없습니다.`);
    setProblem("");
    setProgress(`${chosen.name} 파일을 올리고 있습니다.`);
    onUploading(true);
    try {
      const ticket = await fetch("/admin/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "file", type: chosen.type, size: chosen.size }),
      });
      if (!ticket.ok) throw new Error("ticket");
      const { uploadUrl, url } = (await ticket.json()) as { uploadUrl: string; url: string };
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": chosen.type }, body: chosen });
      if (!put.ok) throw new Error("upload");
      setFile({ url, fileName: chosen.name, size: chosen.size });
    } catch {
      setProblem(`${chosen.name}: 올리지 못했습니다. 다시 시도하거나 로그인 상태를 확인해 주세요.`);
    }
    onUploading(false);
    setProgress("");
  }

  return (
    <fieldset>
      <legend className="mb-2 text-[15px] font-semibold">파일</legend>
      {file && (
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 border border-line bg-mist px-5 py-4">
          <input type="hidden" name="url" value={file.url} />
          <input type="hidden" name="fileName" value={file.fileName} />
          <input type="hidden" name="size" value={file.size} />
          <a href={file.url} target="_blank" rel="noopener noreferrer" className="min-w-0 font-semibold break-all text-court underline underline-offset-4">{file.fileName}</a>
          <span className="text-sm text-muted">{formatBytes(file.size)}</span>
        </div>
      )}
      {canUpload ? (
        <label className={`flex min-h-24 items-center justify-center border border-dashed border-[#8a91a6] px-4 text-center font-semibold text-navy focus-within:outline-3 focus-within:outline-court-light ${progress ? "opacity-50" : "cursor-pointer hover:bg-mist"}`}>
          <input type="file" accept={FILE_TYPES.join(",")} disabled={Boolean(progress)} onChange={pick} className="sr-only" />
          {progress || (file ? "다른 파일로 바꾸기" : "PDF 파일 선택하기")}
        </label>
      ) : (
        <p className="border border-line bg-mist px-5 py-4 text-[15px]">파일 저장소가 연결되지 않아 지금은 새 파일을 올릴 수 없습니다. 다른 항목은 그대로 저장할 수 있습니다.</p>
      )}
      <p className="mt-2 text-sm text-muted">PDF 형식, 30MB까지. 바꾼 파일은 저장을 눌러야 반영됩니다.</p>
      {(problem || error) && <p role="alert" className="mt-2 text-sm font-medium text-[#c62828]">{problem || error?.[0]}</p>}
    </fieldset>
  );
}
