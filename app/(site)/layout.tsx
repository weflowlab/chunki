import { SiteFooter } from "@/components/site-footer";
import { Header } from "@/components/header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-white px-4 py-3 text-navy focus:not-sr-only focus:fixed">본문 바로가기</a>
      <Header />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
