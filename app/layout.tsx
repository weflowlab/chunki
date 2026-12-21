import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | 체육시설 바닥재 전문 시공`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: "website", locale: "ko_KR", siteName: SITE.name, images: [{ url: "/images/site/og-logo.jpg", width: 1200, height: 630, alt: "천기산업개발(주) 오성체육시설(주) 로고" }] },
};

export const viewport: Viewport = { themeColor: "#0b0f33" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
