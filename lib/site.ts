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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chun-ki.com",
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
  { label: "제품소개", href: "/products" },
  { label: "시공실적", href: "/projects" },
  { label: "테니스장 운영", href: "/courts" },
  { label: "공지사항", href: "/notices" },
];
