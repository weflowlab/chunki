"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { label: "문의 내역", href: "/admin" },
  { label: "시공실적", href: "/admin/projects" },
  { label: "공지사항", href: "/admin/notices" },
  { label: "자료실", href: "/admin/downloads" },
  { label: "면허·인증", href: "/admin/certificates" },
];

function Items({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="관리자 메뉴">
      <ul className="flex">
        {MENU.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(item.href);
          return (
            <li key={item.href} className="flex-1 sm:flex-none">
              <Link href={item.href} aria-current={active ? "page" : undefined} className="flex min-h-13 items-center justify-center border-b-[3px] pt-0.5 border-transparent px-1 text-[15px] whitespace-nowrap text-muted hover:text-ink aria-[current=page]:border-navy aria-[current=page]:font-bold aria-[current=page]:text-navy sm:mr-8 sm:text-base">
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AdminNav() {
  return <Items pathname={usePathname()} />;
}

export function AdminNavFallback() {
  return <Items pathname={null} />;
}
