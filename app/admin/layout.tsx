import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "관리자 | 천기산업개발" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-mist">{children}</div>;
}
