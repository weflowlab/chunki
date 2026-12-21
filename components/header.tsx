"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { NAV, type NavItem, SITE } from "@/lib/site";
import { Logo } from "./logo";

/** 모든 공개 페이지는 어두운 히어로로 시작하므로 맨 위에서는 투명, 스크롤하면 흰색이 된다. */
function HeaderView({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  // 드롭다운 항목을 누르면 포커스와 마우스가 메뉴에 남아 있어도 닫는다. 마우스가 메뉴를 벗어나면 다시 열 수 있다.
  const [dismissed, setDismissed] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dialog.current?.close();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // 하위 메뉴 페이지(예: 고객지원 > 자료실)에 있을 때도 상위 메뉴를 표시한다.
  const isSectionActive = (item: NavItem) => isActive(item.href) || (item.children?.some((c) => isActive(c.href)) ?? false);
  // 하위 항목 중 지금 페이지와 가장 길게 맞는 것 하나만 표시한다(/products/tennis-court에서 "전체 제품"은 표시하지 않음).
  // 스크롤되는 드롭다운에서 지금 페이지 항목이 아래에 가려지지 않게 열 때 보이는 위치로 맞춘다.
  const revealCurrent = (e: { currentTarget: HTMLElement }) => {
    const list = e.currentTarget.querySelector("ul");
    const current = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (list && current) list.scrollTop = current.offsetTop - (list.clientHeight - current.offsetHeight) / 2;
  };
  const activeChild = (item: NavItem) =>
    item.children?.filter((c) => isActive(c.href)).sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? "border-b border-line bg-white text-ink" : "text-white"}`}>
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between px-5 md:h-22 md:px-10">
        <Link href="/" aria-label={`${SITE.name} 홈`} className={scrolled ? "text-navy" : ""}>
          <Logo className="h-8 md:h-10" />
        </Link>
        <nav aria-label="주 메뉴" className="hidden h-full items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <div key={item.href} onMouseLeave={() => setDismissed(null)} onMouseEnter={revealCurrent} onFocus={revealCurrent} className="group relative flex h-full items-center">
              <Link href={item.href} aria-current={isSectionActive(item) ? "page" : undefined} className="border-b-2 border-transparent py-2 text-[17px] font-semibold hover:border-current aria-[current=page]:border-current">
                {item.label}
              </Link>
              {item.children && (
                <ul className={`invisible absolute top-full left-1/2 max-h-[234px] min-w-40 -translate-x-1/2 overflow-y-auto overscroll-contain border border-line bg-white thin-scroll text-ink opacity-0 transition-opacity ${dismissed === item.href ? "" : "group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"}`}>
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        aria-current={activeChild(item) === c.href ? "page" : undefined}
                        onClick={(e) => {
                          setDismissed(item.href);
                          e.currentTarget.blur();
                        }}
                        className="block border-l-2 border-transparent px-5 py-2.5 text-[15px] whitespace-nowrap hover:bg-mist hover:text-court aria-[current=page]:border-court aria-[current=page]:bg-mist aria-[current=page]:font-semibold aria-[current=page]:text-court"
                      >
                        {c.label}
                      </Link>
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
                    {item.children.filter((c, i) => i > 0 || !isOverview(item, c)).map((c) => (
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

// 상위 메뉴와 같은 페이지를 가리키는 첫 하위 항목(회사소개, 전체 제품)은 모바일 메뉴에서 뺀다.
// 고객지원 > 공지사항처럼 이름이 다른 항목은 남긴다.
function isOverview(item: NavItem, child: NavItem) {
  return child.href === item.href && (child.label === item.label || child.label.startsWith("전체"));
}

/** 주소가 요청 시점에 정해지는 페이지(/notices/[id])에서도 헤더가 먼저 보이도록 현재 메뉴 표시만 나중에 채운다. */
export function Header() {
  return (
    <Suspense fallback={<HeaderView pathname="" />}>
      <HeaderWithPath />
    </Suspense>
  );
}
