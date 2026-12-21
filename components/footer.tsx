import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { Logo } from "./logo";
import { Container } from "./ui";

export function Footer() {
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
            <ul className="grid grid-cols-2 gap-y-3 lg:gap-x-12 text-[15px] font-semibold text-white">
              {[...NAV, { label: "문의하기", href: "/contact" }].map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:underline">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <p>© {SITE.legalName}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="font-semibold text-white hover:underline">개인정보처리방침</Link>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">인스타그램</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
