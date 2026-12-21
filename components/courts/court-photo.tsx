"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, slidesOf } from "@/components/projects/lightbox";
import type { Court } from "@/data/courts";

/** 구장 대표 사진. 누르면 전체 사진을 크게 본다. 사진이 없으면 자리만 잡아 둔다. */
/** className: 바깥 크기 조정용 (기본은 4:3 비율) */
export function CourtPhoto({ court, sizes, className = "" }: { court: Court; sizes: string; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const images = court.images ?? [];

  if (images.length === 0) {
    return (
      <div className={`flex aspect-4/3 items-center justify-center bg-mist text-sm text-muted ${className}`}>사진 준비 중</div>
    );
  }

  const slides = slidesOf([{ id: court.id, title: court.name, category: court.surface, images }]);

  return (
    <>
      <button type="button" onClick={() => setOpen(0)} className={`group relative block aspect-4/3 w-full overflow-hidden bg-mist ${className}`}>
        <Image src={images[0]} alt={`${court.name} 전경`} fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute right-2 bottom-2 bg-navy-deep/85 px-2 py-1 text-xs font-semibold text-white">
          {images.length > 1 ? `사진 ${images.length}장` : "크게 보기"}
        </span>
      </button>
      <Lightbox slides={slides} index={open} onChange={setOpen} noun="사진" />
    </>
  );
}
