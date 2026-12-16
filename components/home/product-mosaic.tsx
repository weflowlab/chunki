import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

/** 큰 칸 하나(2x2), 넓은 칸 하나(2x1), 나머지 여섯 칸으로 빈틈없이 채운다. */
const SPANS: Record<string, string> = {
  "tennis-court": "col-span-2 row-span-2",
  "inline-skate": "col-span-2",
};
/** 바로 위 구역과 같은 사진이 겹치지 않게 바꾼다. */
const IMAGES: Record<string, string> = { "tennis-court": "/images/projects/403_1.webp" };

export function ProductMosaic() {
  return (
    <ul className="grid auto-rows-[160px] grid-cols-2 gap-2 sm:auto-rows-[220px] lg:auto-rows-[280px] lg:grid-cols-4">
      {products.map((p) => {
        const span = SPANS[p.slug];
        return (
          <li key={p.slug} className={span}>
            <Link href={`/products/${p.slug}`} className="group relative flex h-full items-end overflow-hidden bg-navy-deep text-white">
              <Image
                src={IMAGES[p.slug] ?? p.image.src}
                alt=""
                fill
                sizes={span ? "(min-width: 1360px) 640px, (min-width: 1024px) 50vw, 100vw" : "(min-width: 1360px) 320px, (min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-linear-to-t from-navy-deep/90 via-navy-deep/35 to-transparent" />
              <span className="relative p-4 md:p-6">
                <span className={`block leading-tight font-bold tracking-tight group-hover:underline group-hover:underline-offset-4 ${span ? "text-2xl md:text-4xl" : "text-lg md:text-2xl"}`}>{p.name}</span>
                <span className="mt-1 block text-sm text-white/90 md:text-[15px]">{p.brand}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
