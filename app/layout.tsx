import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | 체육시설 바닥재 전문 시공`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: "website", locale: "ko_KR", siteName: SITE.name, images: ["/images/site/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0b0f33" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
