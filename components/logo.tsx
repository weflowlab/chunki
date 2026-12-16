import { LOGO_CHUNKI, LOGO_OHSUNG, LOGO_SYMBOL } from "./logo-paths";

/** 고객 원본 로고. 색은 currentColor를 따른다. */
export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <svg viewBox="62 373 432 90" className={`w-auto ${className}`} fill="currentColor" role="img" aria-label="천기산업개발(주) 오성체육시설(주)">
      <path d={LOGO_SYMBOL} />
      <path d={LOGO_CHUNKI} />
      <path d={LOGO_OHSUNG} />
    </svg>
  );
}
