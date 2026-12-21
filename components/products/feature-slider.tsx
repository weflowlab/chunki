"use client";

import { useEffect, useRef, useState } from "react";
import { FeatureIcon } from "./feature-icon";

const arrow = "flex size-11 items-center justify-center border border-line transition-colors hover:border-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-30";

/** 제품 특성을 가로로 넘겨 보는 카드 목록. 터치로 밀거나 화살표 버튼으로 넘긴다. */
export function FeatureSlider({ title, features }: { title: string; features: string[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function update() {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function go(dir: 1 | -1) {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.clientWidth + 20), behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <section aria-labelledby="features-heading">
      <div className="flex items-end justify-between gap-6">
        <h2 id="features-heading" className="text-3xl leading-tight font-bold tracking-tight md:text-[44px]">{title}</h2>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="이전 특성" className={arrow}>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.5]"><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="다음 특성" className={arrow}>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.5]"><path d="m6 3 5 5-5 5" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={track}
        onScroll={update}
        className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {features.map((f, i) => (
          <li key={f} className="flex w-[78%] shrink-0 snap-start flex-col border border-line bg-white p-6 sm:w-[46%] md:p-7 lg:w-[calc((100%-60px)/4)]">
            <div className="flex items-start justify-between">
              <span className="flex size-11 items-center justify-center rounded-[10px] bg-court/10">
                <FeatureIcon text={f} className="size-7 text-court" />
              </span>
              <span className="text-[13px] font-bold tracking-wider text-muted/70">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="mt-6 text-[17px] leading-relaxed font-medium">{f}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
