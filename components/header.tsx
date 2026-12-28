"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { NAV, type NavItem, SITE } from "@/lib/site";
import { Logo } from "./logo";

/** 모든 공개 페이지는 어두운 히어로로 시작하므로 맨 위에서는 투명, 스크롤하면 흰색이 된다. */
function HeaderView({ pathname, solid = false }: { pathname: string; solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  // 어두운 첫 화면이 없는 페이지(404 등)는 처음부터 흰 배경 헤더로 둔다.
  const light = scrolled || solid;
  // 드롭다운 항목을 누르면 포커스와 마우스가 메뉴에 남아 있어도 닫는다. 마우스가 메뉴를 벗어나면 다시 열 수 있다.
  const [dismissed, setDismissed] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // 모바일 메뉴에서 펼쳐 둔 하위 메뉴. 열 때마다 지금 보고 있는 페이지의 메뉴를 펼친다.
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dialog.current?.close();
  const openedByPointer = useRef(false);
  const open = (e: { detail: number }) => {
    // 마우스·터치로 열었으면(detail > 0) 닫은 뒤 햄버거 버튼에 포커스 테두리가 남지 않게 한다. 키보드로 열었으면 포커스를 돌려준다.
    openedByPointer.current = e.detail > 0;
    setOpenSection(NAV.find((item) => item.children && isSectionActive(item))?.href ?? null);
    dialog.current?.showModal();
    // 브라우저가 첫 버튼(닫기)에 포커스를 주면 테두리가 보이므로, 패널 자체에 포커스를 둔다.
    panel.current?.focus();
  };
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
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${light ? "border-b border-line bg-white text-ink" : "text-white"}`}>
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between px-5 md:h-22 md:px-10">
        <Link href="/" aria-label={`${SITE.name} 홈`} className={light ? "text-navy" : ""}>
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
          <Link href="/contact" className={`inline-flex min-h-11 items-center px-6 text-[15px] font-semibold transition-colors ${light ? "bg-navy text-white hover:bg-navy-deep" : "bg-white text-navy-deep hover:bg-mist"}`}>
            문의하기
          </Link>
        </nav>
        <button type="button" aria-label="메뉴 열기" onClick={open} className="-mr-2 flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden">
          <span className="h-0.5 w-6 bg-current" /><span className="h-0.5 w-6 bg-current" /><span className="h-0.5 w-6 bg-current" />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label="전체 메뉴"
        onClose={() => { if (openedByPointer.current) (document.activeElement as HTMLElement | null)?.blur(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="drawer m-0 ml-auto h-dvh max-h-none w-[78%] max-w-sm overflow-hidden bg-white text-ink backdrop:bg-black/50"
      >
        <div ref={panel} tabIndex={-1} className="flex h-full flex-col outline-none">
          <div className="flex h-18 shrink-0 items-center justify-between border-b border-line pr-3 pl-6">
            <Logo className="h-7 text-navy" />
            <button type="button" onClick={close} aria-label="메뉴 닫기" className="flex size-11 items-center justify-center">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>
          <nav aria-label="모바일 메뉴" className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-3">
            <ul>
              {NAV.map((item) => {
                const children = item.children;
                const current = isSectionActive(item);
                if (!children?.length) {
                  return (
                    <li key={item.href}>
                      <Link href={item.href} onClick={close} aria-current={current ? "page" : undefined} className="flex min-h-14 items-center px-6 text-lg font-bold aria-[current=page]:text-court">
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const expanded = openSection === item.href;
                const id = `mobile-sub-${item.href.replace(/\W/g, "")}`;
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={id}
                      onClick={() => setOpenSection(expanded ? null : item.href)}
                      className={`flex min-h-14 w-full items-center justify-between px-6 text-left text-lg font-bold ${current || expanded ? "text-court" : ""}`}
                    >
                      {item.label}
                      <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-5 fill-none stroke-current stroke-2 transition-transform ${expanded ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" /></svg>
                    </button>
                    <ul id={id} hidden={!expanded} className="bg-mist py-2">
                      {children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={close}
                            aria-current={activeChild(item) === c.href ? "page" : undefined}
                            className="flex min-h-12 items-center px-9 text-base text-ink/75 aria-[current=page]:font-semibold aria-[current=page]:text-court"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="grid shrink-0 gap-2.5 border-t border-line p-5">
            <a href={`tel:${SITE.tel}`} className="flex min-h-13 items-center justify-center gap-2 border border-line font-semibold">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-[#1e9e4a]"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" /></svg>
              전화하기
            </a>
            <Link href="/contact" onClick={close} className="flex min-h-13 items-center justify-center gap-2 bg-navy font-semibold text-white">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M9 4.5H7a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2h-2" /><rect x="9" y="3" width="6" height="3" rx="1" /><path d="M9 12h6M9 16h6" /></svg>
              문의하기
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}

function HeaderWithPath({ solid }: { solid?: boolean }) {
  return <HeaderView pathname={usePathname()} solid={solid} />;
}

/** 주소가 요청 시점에 정해지는 페이지(/notices/[id])에서도 헤더가 먼저 보이도록 현재 메뉴 표시만 나중에 채운다. */
export function Header({ solid }: { solid?: boolean }) {
  return (
    <Suspense fallback={<HeaderView pathname="" solid={solid} />}>
      <HeaderWithPath solid={solid} />
    </Suspense>
  );
}
