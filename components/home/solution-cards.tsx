import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import type { Product } from "@/lib/product-types";

/** 카드에 보여줄 종목 태그와 요약 정보. 모두 data/products.ts에 있는 내용에서 가져온다. */
/** image: 메인 카드에서만 제품 대표 사진 대신 쓸 사진 (제품 상세 페이지는 그대로) */
const CARD: Record<string, { tag: string; image?: string; rows: (p: Product) => [string, string][] }> = {
  "tennis-court": { tag: "테니스", rows: (p) => [["단면 구성", `${p.layers.length}개 층`], ["사용 이력", "US오픈 · 전국체전"]] },
  "artificial-turf": { tag: "축구 · 테니스", rows: () => [["제품", "축구장용 2종 · 테니스장용 2종"], ["시험 인증", "FIFA 1Star · 2Star"]] },
  "running-track": { tag: "육상", rows: () => [["두께", "14mm"], ["제품 인증", "IAAF(현 세계육상연맹)"]] },
  "multi-purpose": { tag: "농구 · 다목적", rows: (p) => [["단면 구성", `${p.layers.length}개 층`], ["색상", `${p.colors.length}가지`]] },
  "elastic-flooring": { tag: "구기 종목", rows: (p) => [["구조", "고무칩 패드 + EPDM 패드"], ["색상", `${p.colors.length}가지`]] },
  "inline-skate": { tag: "인라인", rows: (p) => [["단면 구성", `${p.layers.length}개 층`], ["색상", `${p.colors.length}가지`]] },
  "indoor-flooring": { tag: "헬스장 · 상업공간", rows: () => [["시리즈", "#500 · #600~800"], ["용도", "헬스장 · 복도 · 전시장"]] },
  gymnasium: { tag: "실내체육관", image: "/images/site/gymnasium.webp", rows: () => [["구조", "삼겹 적층 마루"], ["두께", "22T"]] },
};

export function SolutionCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p) => {
        const card = CARD[p.slug];
        return (
          <li key={p.slug}>
            <Link href={`/products/${p.slug}`} className="group flex h-full flex-col border border-line bg-white transition-colors hover:border-court">
              <div className="relative aspect-16/10 overflow-hidden bg-navy-deep">
                <Image
                  src={card?.image ?? p.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1360px) 320px, (min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {card && <span className="absolute top-3 left-3 border border-court-light/40 bg-navy-deep/90 px-2.5 py-1 text-xs font-semibold text-court-light">{card.tag}</span>}
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-xl font-bold tracking-tight text-navy">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                <dl className="mt-5 border-t border-line text-[13px]">
                  {[["브랜드", p.brand] as [string, string], ...(card?.rows(p) ?? [])].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 border-b border-line py-2.5">
                      <dt className="shrink-0 text-muted">{label}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <span className="mt-auto pt-5 text-sm font-semibold text-court group-hover:underline group-hover:underline-offset-4">
                  자세히 보기 <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
