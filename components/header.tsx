"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { Logo } from "./logo";

/** 모든 공개 페이지는 어두운 히어로로 시작하므로 맨 위에서는 투명, 스크롤하면 흰색이 된다. */
function HeaderView({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dialog.current?.close();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? "border-b border-line bg-white text-ink" : "text-white"}`}>
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between px-5 md:h-22 md:px-10">
        <Link href="/" aria-label={`${SITE.name} 홈`} className={scrolled ? "text-navy" : ""}>
          <Logo className="h-8 md:h-10" />
        </Link>
        <nav aria-label="주 메뉴" className="hidden h-full items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <div key={item.href} className="group relative flex h-full items-center">
              <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className="border-b-2 border-transparent py-2 text-[17px] font-semibold hover:border-current aria-[current=page]:border-current">
                {item.label}
              </Link>
              {item.children && (
                <ul className="invisible absolute top-full left-1/2 min-w-40 -translate-x-1/2 border border-line bg-white py-2 text-ink opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block px-5 py-2.5 text-[15px] hover:bg-mist hover:text-court">{c.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/contact" className={`inline-flex min-h-11 items-center px-6 text-[15px] font-semibold transition-colors ${scrolled ? "bg-navy text-white hover:bg-navy-deep" : "bg-white text-navy-deep hover:bg-mist"}`}>
            문의하기
          </Link>
        </nav>
        <button type="button" aria-label="메뉴 열기" onClick={() => dialog.current?.showModal()} className="-mr-2 flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden">
          <span className="h-0.5 w-6 bg-current" /><span className="h-0.5 w-6 bg-current" /><span className="h-0.5 w-6 bg-current" />
        </button>
      </div>

      <dialog ref={dialog} aria-label="전체 메뉴" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy-deep text-white">
        <div className="flex h-18 items-center justify-between px-5">
          <Logo className="h-8" />
          <button type="button" onClick={close} className="-mr-2 px-2 py-3 text-base font-semibold">닫기</button>
        </div>
        <nav aria-label="모바일 메뉴" className="px-5 pt-6 pb-12">
          <ul>
            {[...NAV, { label: "문의하기", href: "/contact" }].map((item) => (
              <li key={item.href} className="border-b border-white/15 py-4">
                <Link href={item.href} onClick={close} className="block py-1 text-2xl font-bold">{item.label}</Link>
                {"children" in item && item.children && (
                  <ul className="mt-2 flex flex-wrap gap-x-5">
                    {item.children.slice(1).map((c) => (
                      <li key={c.href}><Link href={c.href} onClick={close} className="block py-2 text-white/75">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a href={`tel:${SITE.tel}`} className="mt-8 block text-xl font-bold">{SITE.tel}</a>
        </nav>
      </dialog>
    </header>
  );
}

function HeaderWithPath() {
  return <HeaderView pathname={usePathname()} />;
}

/** 주소가 요청 시점에 정해지는 페이지(/notices/[id])에서도 헤더가 먼저 보이도록 현재 메뉴 표시만 나중에 채운다. */
export function Header() {
  return (
    <Suspense fallback={<HeaderView pathname="" />}>
      <HeaderWithPath />
    </Suspense>
  );
}
