/** 고객이 구글폼·카카오톡으로 제공한 정보. 임의로 바꾸지 않는다. */
export const SITE = {
  name: "천기산업개발",
  legalName: "천기산업개발 주식회사",
  ceo: "최호근",
  bizNo: "229-81-30521",
  address: "서울특별시 영등포구 국회대로70길 7, 311호",
  tel: "02-595-0868",
  email: "chunki04@daum.net",
  instagram: "https://www.instagram.com/inhauni_tennis",
  // 직접 정한 주소가 없으면 Vercel의 운영 도메인을 쓴다(공유 미리보기 사진·사이트맵 주소가 실제로 열리도록).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.chun-ki.com"),
  description:
    "테니스장, 다목적구장, 실내체육관 등 체육시설 바닥재 전문 시공 기업 천기산업개발입니다. 1997년 설립 이후 전국 체육시설을 시공하고 테니스장을 운영합니다.",
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  {
    label: "회사소개",
    href: "/about",
    children: [
      { label: "회사소개", href: "/about" },
      { label: "면허·인증", href: "/about/certificates" },
      { label: "오시는길", href: "/about/location" },
    ],
  },
  {
    label: "제품소개",
    href: "/products",
    // data/products.ts의 순서·이름과 맞춘다. 헤더가 클라이언트 컴포넌트라 제품 데이터 전체를 불러오지 않으려고 따로 적는다.
    children: [
      { label: "전체 제품", href: "/products" },
      { label: "테니스장", href: "/products/tennis-court" },
      { label: "인조잔디", href: "/products/artificial-turf" },
      { label: "육상경기장", href: "/products/running-track" },
      { label: "다목적구장 바닥재", href: "/products/multi-purpose" },
      { label: "다용도 탄성바닥재", href: "/products/elastic-flooring" },
      { label: "인라인스케이트장", href: "/products/inline-skate" },
      { label: "실내바닥재", href: "/products/indoor-flooring" },
      { label: "실내체육관", href: "/products/gymnasium" },
    ],
  },
  { label: "시공실적", href: "/projects" },
  { label: "테니스장 운영", href: "/courts" },
  {
    label: "고객지원",
    href: "/notices",
    children: [
      { label: "공지사항", href: "/notices" },
      { label: "자료실", href: "/downloads" },
    ],
  },
];
