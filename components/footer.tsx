import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { DEFAULT_SOCIAL_LINKS, SOCIAL_LINKS, type SocialKey, type SocialLinks } from "@/lib/social";
import { Logo } from "./logo";
import { Container } from "./ui";

const SOCIAL_ICONS: Record<SocialKey, React.ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current" strokeWidth={2}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" className="fill-current stroke-none" />
    </svg>
  ),
  blog: (
    <svg viewBox="0 0 28 16" aria-hidden="true" className="h-3.5 w-auto fill-current">
      <text x="14" y="12.5" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="-0.5">blog</text>
    </svg>
  ),
};

/** 관리자 화면에 저장한 주소가 있는 SNS만 흰 동그라미 아이콘으로 보여 준다. */
function SocialIcons({ links }: { links: SocialLinks }) {
  const items = SOCIAL_LINKS.filter(({ key }) => links[key]);
  if (!items.length) return null;
  return (
    <ul className="mb-7 flex gap-3 lg:justify-end">
      {items.map(({ key, label }) => (
        <li key={key}>
          <a
            href={links[key]} target="_blank" rel="noopener noreferrer" aria-label={`${SITE.name} ${label} (새 창)`}
            className="flex size-10 items-center justify-center rounded-full bg-white text-navy-deep transition-opacity hover:opacity-80"
          >
            {SOCIAL_ICONS[key]}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** social을 넘기지 않으면(오류 화면 등) 처음 넣어 둔 주소를 쓴다. 보통은 SiteFooter가 관리자에 저장한 주소를 넘긴다. */
export function Footer({ social = DEFAULT_SOCIAL_LINKS }: { social?: SocialLinks }) {
  return (
    <footer className="bg-navy-deep text-white/75">
      <Container className="py-14 md:py-20">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div>
            <Logo className="h-11 text-white" />
            <address className="mt-8 space-y-1.5 text-[15px] leading-relaxed not-italic">
              <p>{SITE.legalName} · 대표 {SITE.ceo} · 사업자등록번호 {SITE.bizNo}</p>
              <p>{SITE.address}</p>
              <p>
                전화 <a className="hover:text-white" href={`tel:${SITE.tel}`}>{SITE.tel}</a> · 이메일{" "}
                <a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </address>
          </div>
          <nav aria-label="하단 메뉴">
            <SocialIcons links={social} />
            <ul className="grid grid-cols-2 gap-y-3 lg:gap-x-12 text-[15px] font-semibold text-white">
              {[...NAV, { label: "문의하기", href: "/contact" }].map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:underline">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <p>© {SITE.legalName}</p>
          <Link href="/privacy" className="font-semibold text-white hover:underline">개인정보처리방침</Link>
        </div>
      </Container>
    </footer>
  );
}
