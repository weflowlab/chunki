import type { ReactNode } from "react";

/** 메인 섹션 머리: 영문 소제목 + 제목, 오른쪽에 설명이나 버튼 */
export function SectionHead({
  eyebrow,
  title,
  description,
  action,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mb-14">
      <div>
        <p className={`text-xs font-bold tracking-[0.2em] uppercase md:text-[13px] ${dark ? "text-court-light" : "text-court"}`}>{eyebrow}</p>
        <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight md:text-[42px]">{title}</h2>
      </div>
      {description && <p className={`max-w-md text-[15px] leading-relaxed whitespace-pre-line md:text-base ${dark ? "text-white/75" : "text-muted"}`}>{description}</p>}
      {action}
    </div>
  );
}
