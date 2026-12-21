"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ButtonLink, Container } from "@/components/ui";

export type HeroSlide = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const INTERVAL = 7000;
const QUERY = "(prefers-reduced-motion: reduce)";
const pad = (n: number) => String(n).padStart(2, "0");

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Hero({ heading, slides }: { heading: string; slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(QUERY).matches, () => true);
  const playing = choice ?? !reduced;
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  // 평소에는 진행 바 애니메이션이 끝나면 넘어간다(정지하면 바도 그 자리에서 멈춤).
  // 움직임 줄이기 설정에서는 애니메이션 없이 타이머로만 넘긴다.
  useEffect(() => {
    if (!playing || !reduced) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, reduced, index, slides.length]);

  const control = "flex size-11 items-center justify-center border border-white/45 transition-colors hover:border-court hover:bg-court";

  return (
    <section aria-roledescription="슬라이드" aria-label="주요 안내" className="relative flex h-svh max-h-[1100px] min-h-[640px] flex-col overflow-hidden bg-navy-deep text-white">
      <h1 className="sr-only">{heading}</h1>
      {slides.map((slide, i) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt=""
          fill
          sizes="100vw"
          preload={i === 0}
          fetchPriority={i === 0 ? "high" : "low"}
          className={`object-cover ${i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
          style={{ objectPosition: slide.imagePosition, transition: "opacity 1s ease, transform 7s ease-out" }}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-r from-navy-deep/90 via-navy-deep/55 to-navy-deep/15" />
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-navy-deep/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-navy-deep/70 to-transparent" />

      <Container className="relative grid flex-1 items-center pt-18 md:pt-22">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="슬라이드"
            aria-label={`${slides.length}장 중 ${i + 1}번째`}
            inert={i !== index}
            onFocus={() => setChoice(false)}
            className={`col-start-1 row-start-1 max-w-3xl transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-court-light uppercase md:text-[13px]">
              <span aria-hidden="true" className="h-0.5 w-7 bg-court-light" />
              {slide.eyebrow}
            </p>
            <h2 className="mt-5 text-[38px] leading-[1.2] font-bold tracking-tight whitespace-pre-line md:text-6xl">{slide.title}</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed whitespace-pre-line text-white/85 md:text-lg">{slide.description}</p>
            <div className="mt-10 grid w-fit grid-cols-2 gap-3">
              <ButtonLink href={slide.primary.href} variant="court">{slide.primary.label}</ButtonLink>
              <ButtonLink href={slide.secondary.href} variant="ghost" className="bg-navy-deep/40">{slide.secondary.label}</ButtonLink>
            </div>
          </div>
        ))}
      </Container>

      <Container className="relative flex items-center justify-between gap-6 pt-6 pb-6 md:pb-9">
        <div className="flex items-center gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`${i + 1}번째 슬라이드 보기`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className="group flex h-11 w-12 items-center md:w-14"
            >
              <span className="relative h-[3px] w-full overflow-hidden bg-white/35 transition-colors group-hover:bg-white/60">
                {i === index && (
                  <span
                    className="absolute inset-0 origin-left bg-court-light"
                    style={reduced ? undefined : { animation: `hero-progress ${INTERVAL}ms linear forwards`, animationPlayState: playing ? "running" : "paused" }}
                    onAnimationEnd={() => go(1)}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="mr-3 hidden text-[13px] font-semibold tracking-[0.14em] tabular-nums sm:inline">
            {pad(index + 1)} / {pad(slides.length)}
          </span>
          <button type="button" onClick={() => go(-1)} aria-label="이전 슬라이드" className={control}>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.5]"><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} aria-label="다음 슬라이드" className={control}>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.5]"><path d="m6 3 5 5-5 5" /></svg>
          </button>
          <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? "자동 넘김 정지" : "자동 넘김 재생"} className={control}>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-current">
              {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M3 1.5v13L14 8z" />}
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
}
