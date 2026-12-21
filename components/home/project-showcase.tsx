"use client";

import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/components/ui";

export type ShowcaseItem = { id: number; title: string; category: string; client: string; year: number | null; src: string };
export type ShowcaseTab = { label: string; href: string; items: ShowcaseItem[] };

export function ProjectShowcase({ tabs }: { tabs: ShowcaseTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <>
      <div role="group" aria-label="공사 종류" className="-mx-5 mb-8 flex gap-2 overflow-x-auto border-b border-line px-5 pb-4 md:mx-0 md:px-0">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-11 shrink-0 px-5 text-[15px] transition-colors ${i === active ? "bg-navy font-semibold text-white" : "font-medium text-muted hover:text-navy"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tab.items.map((p) => (
          <li key={p.id} className="border border-line bg-white">
            <div className="relative aspect-16/10 overflow-hidden bg-mist">
              <Image src={p.src} alt={`${p.title} 현장`} fill sizes="(min-width: 1360px) 430px, (min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5 md:p-6">
              <p className="text-xs font-bold text-court">{p.category}</p>
              <h3 className="mt-1.5 line-clamp-2 text-lg leading-snug font-bold tracking-tight text-navy">{p.title}</h3>
              <p className="mt-4 flex justify-between gap-4 border-t border-line pt-3 text-[13px] text-muted">
                <span>{p.client || " "}</span>
                {p.year && <span className="shrink-0">{p.year}년</span>}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        <ButtonLink href={tab.href} variant="outline">
          {active === 0 ? "시공실적 전체 보기" : `${tab.label} 실적 전체 보기`}
        </ButtonLink>
      </div>
    </>
  );
}
