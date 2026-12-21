"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Lightbox, slidesOf } from "@/components/projects/lightbox";
import type { ProjectItem } from "@/components/projects/types";
import { ButtonLink } from "@/components/ui";

/** 사진이 있는 실적만 받는다. 카드를 누르면 지금 탭의 실적 사진을 크게 넘겨 볼 수 있다. */
export type ShowcaseItem = ProjectItem & { images: string[] };
export type ShowcaseTab = { label: string; href: string; items: ShowcaseItem[] };

export function ProjectShowcase({ tabs }: { tabs: ShowcaseTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  const [open, setOpen] = useState<number | null>(null);
  const slides = useMemo(() => slidesOf(tab.items), [tab.items]);

  return (
    <>
      <div role="group" aria-label="공사 종류" className="-mx-5 mb-8 flex gap-2 overflow-x-auto border-b border-line px-5 pb-4 md:mx-0 md:px-0">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setOpen(null);
            }}
            className={`min-h-11 shrink-0 px-5 text-[15px] transition-colors ${i === active ? "bg-navy font-semibold text-white" : "font-medium text-muted hover:text-navy"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tab.items.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setOpen(slides.findIndex((s) => s.project.id === p.id))}
              className="group block h-full w-full border border-line bg-white text-left transition-colors hover:border-court"
            >
              <span className="relative block aspect-16/10 overflow-hidden bg-mist">
                <Image src={p.images[0]} alt="" fill sizes="(min-width: 1360px) 430px, (min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                {p.images.length > 1 && <span className="absolute right-0 bottom-0 bg-navy-deep px-3 py-1.5 text-sm font-semibold text-white">사진 {p.images.length}장</span>}
              </span>
              <span className="block p-5 md:p-6">
                <span className="block text-xs font-bold text-court">{p.category}</span>
                <span className="mt-1.5 line-clamp-2 text-lg leading-snug font-bold tracking-tight text-navy group-hover:text-court">
                  {p.title}
                  <span className="sr-only"> 사진 크게 보기</span>
                </span>
                <span className="mt-4 flex justify-between gap-4 border-t border-line pt-3 text-[13px] text-muted">
                  <span>{p.client || " "}</span>
                  {p.year && <span className="shrink-0">{p.year}년</span>}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        <ButtonLink href={tab.href} variant="outline">
          {active === 0 ? "시공실적 전체 보기" : `${tab.label} 실적 전체 보기`}
        </ButtonLink>
      </div>
      <Lightbox slides={slides} index={open} onChange={setOpen} />
    </>
  );
}
