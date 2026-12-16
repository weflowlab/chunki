import { Suspense, type ReactNode } from "react";
import { LogoutButton } from "@/components/admin/logout-button";
import { AdminNav, AdminNavFallback } from "@/components/admin/nav";
import { NotifyProvider } from "@/components/admin/notify";

/** 틀만 그린다. 로그인 확인은 각 화면의 조회 함수와 서버 액션에서 매번 한다. */
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <NotifyProvider>
      <header className="border-b border-line bg-white">
        <div className="bg-navy-deep text-white">
          <div className="mx-auto flex min-h-13 max-w-[1100px] items-center justify-between px-5">
            <p className="font-bold">천기산업개발 관리자</p>
            <div className="-mr-3 flex items-center">
              <a href="/" target="_blank" className="flex min-h-11 items-center px-3 text-sm font-semibold hover:underline">홈페이지</a>
              <LogoutButton />
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1100px] px-2 sm:px-5">
          <Suspense fallback={<AdminNavFallback />}><AdminNav /></Suspense>
        </div>
      </header>
      <main className="mx-auto max-w-[1100px] px-5 pt-8 pb-28">{children}</main>
    </NotifyProvider>
  );
}
