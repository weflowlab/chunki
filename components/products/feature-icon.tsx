/**
 * 제품 특성 문장에 맞는 선 아이콘. 문장의 핵심어로 8가지 중 하나를 고른다.
 * 규칙은 위에서부터 먼저 맞는 것을 쓰고, 어디에도 안 맞으면 구조(layers) 아이콘을 쓴다.
 */
type Kind = "grip" | "glare" | "layers" | "drop" | "wrench" | "bounce" | "shield" | "palette";

const RULES: [Kind, RegExp][] = [
  ["grip", /논슬립|미끄러/],
  ["glare", /빛 반사/],
  ["layers", /적층|층이 있어/],
  ["drop", /물에|습기|블리스터|통기/],
  ["wrench", /보수|유지관리|시공이 간편/],
  ["bounce", /탄성|탄력|충격|바운드|볼 스피드/],
  ["shield", /내구|내마모|마모|래커|인증|계절|무거운/],
  ["palette", /색상|패턴/],
];

export function featureKind(text: string): Kind {
  return RULES.find(([, re]) => re.test(text))?.[0] ?? "layers";
}

const PATHS: Record<Kind, React.ReactNode> = {
  // 미끄럼 방지: 운동화와 바닥 홈
  grip: (
    <>
      <path d="M3 17V9c0-1 .6-2 1.6-2H8l1.5 3c2.5.8 6 1.5 8.5 2.3 1.8.6 3 1.8 3 3.2V17H3Z" />
      <path d="M11 10.5 10 12.5M14 11.3l-1 2" />
      <path d="M3 21l2-2M8 21l2-2M13 21l2-2M18 21l2-2" />
    </>
  ),
  // 빛 반사 적음: 사선이 그어진 해
  glare: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      <path d="M3 21 21 3" />
    </>
  ),
  // 구조: 겹친 층
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  // 물·습기에 강함: 물방울
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  // 보수·유지관리: 렌치
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8Z" />,
  // 탄성·바운드: 튀는 공
  bounce: (
    <>
      <circle cx="12" cy="8" r="5.5" />
      <path d="M8.3 4c2.2 2.2 2.2 5.8 0 8M15.7 4c-2.2 2.2-2.2 5.8 0 8" />
      <path d="M3 21h18M8 18.5l-1.5-1.5M16 18.5l1.5-1.5M12 17.5v-1" />
    </>
  ),
  // 내구성·인증: 방패
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  // 색상·디자인: 색상 칩
  palette: (
    <>
      <rect x="3" y="3" width="8" height="8" />
      <rect x="13" y="3" width="8" height="8" />
      <rect x="3" y="13" width="8" height="8" />
      <rect x="13" y="13" width="8" height="8" />
    </>
  ),
};

export function FeatureIcon({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>
      {PATHS[featureKind(text)]}
    </svg>
  );
}
