"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Lightbox, slidesOf } from "./lightbox";
import type { ProjectItem } from "./types";

/** 사진 있는 실적. visible까지만 보여주되 크게 보기에서는 전체를 넘겨 볼 수 있다. */
export function PhotoGrid({ projects, visible = projects.length, lead = false }: { projects: ProjectItem[]; visible?: number; lead?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const slides = useMemo(() => slidesOf(projects), [projects]);

  return (
    <>
      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-y-14">
        {projects.slice(0, visible).map((p, i) => {
          const large = lead && i < 2;
          const count = p.images?.length ?? 0;
          return (
            <li key={p.id} className={large ? "lg:col-span-3" : "lg:col-span-2"}>
              <button id={`photo-${p.id}`} type="button" onClick={() => setOpen(slides.findIndex((s) => s.project.id === p.id))} className="group block w-full text-left">
                <span className={`relative block overflow-hidden bg-mist ${large ? "aspect-[3/2]" : "aspect-[4/3]"}`}>
                  <Image
                    src={p.images![0]}
                    alt=""
                    fill
                    sizes={large ? "(min-width: 1024px) 640px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-opacity group-hover:opacity-85"
                  />
                  {count > 1 && <span className="absolute right-0 bottom-0 bg-navy-deep px-3 py-1.5 text-sm font-semibold text-white">사진 {count}장</span>}
                </span>
                <span className={`mt-4 block leading-snug font-bold group-hover:text-court ${large ? "text-xl md:text-2xl" : "text-lg"}`}>
                  {p.title}
                  <span className="sr-only"> 사진 크게 보기</span>
                </span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{[p.client, p.period].filter(Boolean).join(" · ")}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <Lightbox slides={slides} index={open} onChange={setOpen} />
    </>
  );
}
