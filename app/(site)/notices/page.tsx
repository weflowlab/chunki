import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/components/admin/format";
import { Container, PageHero } from "@/components/ui";
import { getNotices } from "@/lib/data";

export const metadata: Metadata = {
  title: "공지사항",
  description: "천기산업개발의 소식과 운영 테니스장 이용 안내를 확인하세요.",
  alternates: { canonical: "/notices" },
};

export default async function NoticesPage() {
  const notices = await getNotices();
  return (
    <>
      <PageHero title="공지사항" description="회사 소식과 테니스장 이용 안내를 전합니다." image="/images/site/court-top.webp" />
      <Container className="py-16 md:py-24">
        {notices.length === 0 ? (
          <div className="border-y border-line py-20 text-center md:py-28">
            <h2 className="text-2xl font-bold">등록된 공지사항이 없습니다</h2>
            <p className="mt-3 text-muted">새로운 소식이 있으면 이곳에서 알려드리겠습니다.</p>
          </div>
        ) : (
          <ul className="border-t-2 border-ink">
            {notices.map((n) => (
              <li key={n.id} className="border-b border-line">
                <Link href={`/notices/${n.id}`} className="flex flex-col gap-2 py-6 hover:text-court sm:flex-row sm:items-center sm:gap-8">
                  <span className="flex min-w-0 flex-1 items-start gap-3 text-lg font-semibold md:text-xl">
                    {n.pinned && <span className="mt-0.5 shrink-0 bg-navy px-2 py-1 text-xs font-semibold text-white">중요</span>}
                    <span className="min-w-0">{n.title}</span>
                  </span>
                  <time dateTime={n.createdAt.toISOString()} className="shrink-0 text-[15px] text-muted">{formatDate(n.createdAt)}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
