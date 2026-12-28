"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PublicCertificate } from "@/lib/data";

export function CertificateList({ docs }: { docs: PublicCertificate[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(docs[0]);

  const open = (doc: PublicCertificate) => {
    setSelected(doc);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="border-t border-ink">
        {docs.map((doc) => (
          <li key={doc.id} className="grid grid-cols-[96px_1fr] gap-5 border-b border-line py-7 sm:grid-cols-[140px_1fr] sm:gap-9">
            <button type="button" onClick={() => open(doc)} aria-label={`${doc.title}(${doc.subject}) 크게 보기`} className="group self-start">
              <span className="block border border-line bg-white p-1 group-hover:border-court">
                <Image src={doc.image} alt="" width={doc.width} height={doc.height} sizes="140px" className="h-auto w-full" />
              </span>
              <span className="mt-1 flex min-h-8 items-center justify-center text-sm font-semibold text-court group-hover:underline">크게 보기</span>
            </button>
            <div>
              <h4 className="text-lg leading-snug font-bold md:text-xl">{doc.title}</h4>
              <dl className="mt-3 space-y-1.5 text-[15px] leading-relaxed">
                {doc.subject && <Row label="대상" value={doc.subject} />}
                {doc.holder && <Row label="명의" value={doc.holder} />}
                {doc.issuer && <Row label="발급" value={doc.issuer} />}
                {doc.number && <Row label="번호" value={doc.number} />}
                {doc.period && <Row label="일자" value={doc.period} />}
              </dl>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={selected.title}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[94dvh] w-[min(640px,94vw)] max-w-none overflow-y-auto bg-white text-ink backdrop:bg-navy-deep/85"
      >
        <div className="p-4 md:p-6">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="font-bold">{selected.title}</p>
            <button type="button" onClick={() => dialog.current?.close()} className="-mr-2 min-h-11 shrink-0 px-3 font-semibold">닫기</button>
          </div>
          <Image src={selected.image} alt={[selected.title, selected.subject && `대상 ${selected.subject}`, selected.holder && `명의 ${selected.holder}`].filter(Boolean).join(". ")} width={selected.width} height={selected.height} unoptimized className="h-auto w-full border border-line" />
        </div>
      </dialog>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4">
      <dt className="w-14 shrink-0 text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
