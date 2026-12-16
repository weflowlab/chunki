"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ButtonLink, Container } from "@/components/ui";

export type HeroSlide = {
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const INTERVAL = 7000;
const QUERY = "(prefers-reduced-motion: reduce)";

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

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, index, slides.length]);

  return (
    <section aria-roledescription="슬라이드" aria-label="주요 안내" className="relative flex h-svh max-h-[1100px] min-h-[620px] flex-col justify-end overflow-hidden bg-navy-deep text-white">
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
          className={`object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: slide.imagePosition }}
        />
      ))}
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-navy-deep/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-4/5 bg-linear-to-t from-navy-deep/95 via-navy-deep/60 to-transparent" />

      <Container className="relative grid">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="슬라이드"
            aria-label={`${slides.length}장 중 ${i + 1}번째`}
            inert={i !== index}
            onFocus={() => setChoice(false)}
            className={`col-start-1 row-start-1 self-end transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <h2 className="text-[40px] leading-[1.15] font-bold tracking-tight whitespace-pre-line md:text-7xl">{slide.title}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-xl">{slide.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={slide.primary.href} variant="white">{slide.primary.label}</ButtonLink>
              <ButtonLink href={slide.secondary.href} variant="ghost">{slide.secondary.label}</ButtonLink>
            </div>
          </div>
        ))}
      </Container>

      <Container className="relative mt-8 mb-6 md:mt-12 md:mb-8">
        <div className="flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`${i + 1}번째 슬라이드 보기`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className="group flex h-11 w-12 items-center md:w-20"
            >
              <span className={`w-full transition-all ${i === index ? "h-[3px] bg-white" : "h-px bg-white/60 group-hover:bg-white"}`} />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "자동 넘김 정지" : "자동 넘김 재생"}
            className="ml-2 flex size-11 items-center justify-center"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
              {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M3 1.5v13L14 8z" />}
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
}
