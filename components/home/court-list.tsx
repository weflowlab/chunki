"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import type { Court } from "@/data/courts";

const PREVIEW_W = 288; // w-72
const PREVIEW_H = 216; // 4:3
/** 마우스를 이만큼 올려 두면 원이 다 차고 해당 구장으로 이동한다. */
const HOLD_MS = 1300;
const RING_R = 26;
const RING_C = 2 * Math.PI * RING_R;
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * 메인 화면 테니스장 목록. 마우스를 올리면 커서 옆에 사진이 뜨고, 가운데 원이 다 차면(또는 누르면)
 * 테니스장 안내의 해당 구장으로 간다. 미리보기는 넓은 화면에서만 보인다.
 */
export function CourtList({ courts }: { courts: Court[] }) {
  const router = useRouter();
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  // 움직임 줄이기 설정에서는 애니메이션이 즉시 끝나 버리므로 원과 자동 이동을 쓰지 않는다.
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(QUERY).matches, () => true);

  function move(e: MouseEvent<HTMLUListElement>) {
    // 커서 오른쪽에 띄우되(이름을 가리지 않게) 목록 밖으로 나가면 왼쪽으로 뒤집고, 위아래는 목록 안에 묶는다.
    const box = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - box.left;
    const cy = e.clientY - box.top;
    const x = cx + 32 + PREVIEW_W > box.width ? cx - 32 - PREVIEW_W : cx + 32;
    const y = Math.min(Math.max(cy - PREVIEW_H / 2, 0), Math.max(box.height - PREVIEW_H, 0));
    preview.current?.style.setProperty("transform", `translate(${x}px, ${y}px)`);
  }

  return (
    <div className="relative">
      <ul onMouseMove={move} onMouseLeave={() => setHover(null)} className="border-t border-white/40">
        {courts.map((court) => (
          <li key={court.id}>
            <Link
              href={`/courts#court-${court.id}`}
              onMouseEnter={() => setHover(court.id)}
              className="group grid gap-x-6 gap-y-1 border-b border-white/15 py-5 transition-colors hover:bg-white/5 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)_minmax(0,1.2fr)_24px] xl:grid-cols-[minmax(0,1fr)_180px_215px_24px] md:items-baseline md:px-3"
            >
              <span className="text-lg font-bold group-hover:text-court-light">{court.name}</span>
              <span className="text-[15px] text-white/80">{court.surface}</span>
              <span className="text-[15px] text-white/80 xl:whitespace-nowrap">{court.hours}</span>
              <span aria-hidden="true" className="hidden text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-court-light md:block">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <div ref={preview} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 hidden aspect-4/3 w-72 lg:block" style={{ transition: "transform 120ms ease-out" }}>
        {courts.map((court) => (
          <div key={court.id} className={`absolute inset-0 overflow-hidden bg-navy-deep shadow-2xl transition-[opacity,scale] duration-200 ${hover === court.id ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}>
            {court.images?.[0] ? (
              <Image src={court.images[0]} alt="" fill sizes="288px" className="object-cover" />
            ) : (
              <span className="absolute inset-x-0 bottom-0 p-4 text-sm text-white/60">사진 준비 중</span>
            )}
            <span className="absolute inset-0 bg-navy-deep/30" />
          </div>
        ))}

        {hover !== null && !reduced && (
          <svg key={hover} viewBox="0 0 64 64" className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 -rotate-90 drop-shadow-lg">
            <circle cx="32" cy="32" r={RING_R} className="fill-navy-deep/45 stroke-white/35" strokeWidth="3" />
            <circle
              cx="32"
              cy="32"
              r={RING_R}
              fill="none"
              className="stroke-white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              style={{ ["--ring-c" as string]: RING_C, animation: `court-ring ${HOLD_MS}ms linear forwards` }}
              onAnimationEnd={() => router.push(`/courts#court-${hover}`)}
            />
          </svg>
        )}
      </div>
    </div>
  );
}
