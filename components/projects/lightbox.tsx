"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectItem } from "./types";

export type Slide = { project: ProjectItem; src: string; order: number };

export function slidesOf(projects: ProjectItem[]): Slide[] {
  return projects.flatMap((project) => (project.images ?? []).map((src, i) => ({ project, src, order: i + 1 })));
}

const navButton = "flex size-12 items-center justify-center border border-white/50 transition-colors hover:bg-white hover:text-navy-deep";
const icon = "size-5 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]";

/** index가 null이 아니면 열린다. 포커스 가두기와 Esc 닫기는 dialog 기본 동작을 쓴다. */
/** noun: 화면 읽기용 이름과 사진 대체 텍스트에 쓰는 말 (기본 "시공 사진") */
export function Lightbox({ slides, index, onChange, noun = "시공 사진" }: { slides: Slide[]; index: number | null; onChange: (index: number | null) => void; noun?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const slide = index === null ? undefined : slides[index];
  const open = Boolean(slide);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const move = (step: number) => {
    if (index !== null) onChange((index + step + slides.length) % slides.length);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={`${noun} 크게 보기`}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-navy-deep text-white"
    >
      {slide && index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-3 md:px-10">
            <p className="text-sm text-white/80 tabular-nums">{index + 1} / {slides.length}</p>
            <button type="button" autoFocus onClick={() => onChange(null)} aria-label="닫기" className="-mr-3 flex size-11 items-center justify-center transition-opacity hover:opacity-70">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-[1.75] [stroke-linecap:round]"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-5 md:px-10" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
            {/* 원본이 작은 사진이 많아 원본 크기보다 늘리지 않는다. */}
            <Image
              key={slide.src}
              src={slide.src}
              alt={`${slide.project.title} ${noun} ${slide.order}`}
              width={1600}
              height={1200}
              unoptimized
              loading="eager"
              className="h-auto max-h-full w-auto max-w-full"
            />
          </div>
          <div className="flex flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10 md:py-6">
            <div aria-live="polite">
              <p className="text-lg leading-snug font-bold md:text-xl">{slide.project.title}</p>
              <p className="mt-1 text-[15px] text-white/80">
                {[slide.project.client, slide.project.period, slide.project.category].filter(Boolean).join(" · ")}
              </p>
            </div>
            {slides.length > 1 && (
              <div className="flex shrink-0 gap-2 self-end md:self-auto">
                <button type="button" onClick={() => move(-1)} aria-label="이전 사진" className={navButton}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}><path d="m15 5-7 7 7 7" /></svg>
                </button>
                <button type="button" onClick={() => move(1)} aria-label="다음 사진" className={navButton}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
