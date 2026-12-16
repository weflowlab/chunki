import Image from "next/image";
import type { Product } from "@/lib/product-types";

const FIRST = 18;

function Swatches({ colors }: { colors: Product["colors"] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9">
      {colors.map((c) => (
        <li key={c.name}>
          <div className="relative aspect-square overflow-hidden border border-line bg-mist" style={c.hex ? { backgroundColor: c.hex } : undefined}>
            {c.image && <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 140px, 33vw" className="object-cover" />}
          </div>
          <p className="mt-2 text-sm leading-snug font-medium">{c.name}</p>
        </li>
      ))}
    </ul>
  );
}

export function ColorChart({ colors }: { colors: Product["colors"] }) {
  const rest = colors.slice(FIRST);
  return (
    <>
      <Swatches colors={colors.slice(0, FIRST)} />
      {rest.length > 0 && (
        <details className="mt-8">
          <summary className="inline-flex min-h-12 items-center border border-navy px-7 text-[15px] font-semibold text-navy hover:bg-navy hover:text-white">나머지 색상 {rest.length}종</summary>
          <div className="mt-8"><Swatches colors={rest} /></div>
        </details>
      )}
      <p className="mt-6 text-sm text-muted">화면에 보이는 색상은 실제 제품과 다를 수 있습니다.</p>
    </>
  );
}
