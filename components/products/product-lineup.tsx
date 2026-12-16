"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type LineupItem = { slug: string; name: string; brand: string; summary: string; image: { src: string; alt: string } };

/** 넓은 화면은 이름 목록과 큰 사진, 좁은 화면은 제품별 사진을 차례로 보여준다. */
export function ProductLineup({ items }: { items: LineupItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:grid lg:grid-cols-[1fr_1.08fr] lg:gap-16">
      <ul className="space-y-12 lg:space-y-0 lg:border-t lg:border-line">
        {items.map((p, i) => (
          <li key={p.slug} className="lg:border-b lg:border-line">
            <Link
              href={`/products/${p.slug}`}
              prefetch
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group block transition-colors lg:py-6 ${active === i ? "lg:text-navy" : "lg:text-muted"}`}
            >
              <span className="relative mb-5 block aspect-[4/3] overflow-hidden bg-mist lg:hidden">
                <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
              </span>
              <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-[28px] leading-tight font-bold tracking-tight lg:text-[36px]">{p.name}</span>
                <span className="text-base font-semibold text-court">{p.brand}</span>
              </span>
              <span className="mt-2 block leading-relaxed text-muted">{p.summary}</span>
              <span className="mt-3 inline-block font-semibold text-navy underline underline-offset-4 lg:hidden">자세히 보기</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-28">
          <div className="relative aspect-square max-h-[calc(100vh-9rem)] w-full overflow-hidden bg-mist">
          {items.map((p, i) => (
            <Image
              key={p.slug}
              src={p.image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 660px, 1px"
              className={`object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}
