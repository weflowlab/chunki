"use client";

import type { ReactNode } from "react";

/** 고르면 바로 목록에 반영되도록 감싼 검색 폼을 제출한다. */
export function SortSelect({ name, defaultValue, label, children }: { name: string; defaultValue: string; label: string; children: ReactNode }) {
  return (
    <div className="relative shrink-0">
      <label htmlFor={`sort-${name}`} className="sr-only">{label}</label>
      <select
        id={`sort-${name}`}
        name={name}
        defaultValue={defaultValue}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="h-13 w-full cursor-pointer appearance-none border border-[#858ba0] bg-white pr-10 pl-4 text-base hover:border-navy focus:border-navy"
      >
        {children}
      </select>
      <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 fill-none stroke-current stroke-[1.75] text-navy [stroke-linecap:round] [stroke-linejoin:round]"><path d="m4 6 4 4 4-4" /></svg>
    </div>
  );
}
