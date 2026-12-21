import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/components/admin/format";
import { CtaBanner } from "@/components/cta-banner";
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
      <PageHero title="공지사항" description="회사 소식과 테니스장 이용 안내를 전합니다." image="/images/site/support-balls.webp" />
      <Container className="py-16 md:py-24">
        <div className="mx-auto max-w-[1180px]">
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
                  <span className="flex min-w-0 flex-1 items-center gap-3 text-lg font-semibold md:text-xl">
                    {n.pinned && (
                      <svg viewBox="0 0 24 24" role="img" aria-label="고정 공지" className="size-5 shrink-0 fill-court text-court">
                        <path d="M16 3a1 1 0 0 1 .7 1.7L15 6.4v4.1l2.6 2.6a1 1 0 0 1-.7 1.7H13v5.7a1 1 0 0 1-2 0v-5.7H7.1a1 1 0 0 1-.7-1.7L9 10.5V6.4L7.3 4.7A1 1 0 0 1 8 3Z" />
                      </svg>
                    )}
                    <span className="min-w-0">{n.title}</span>
                  </span>
                  <time dateTime={n.createdAt.toISOString()} className="shrink-0 text-[15px] text-muted">{formatDate(n.createdAt)}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <CtaBanner className="mt-14" title="찾으시는 내용이 없나요?" description="궁금한 점을 남겨 주시면 확인 후 연락드립니다." />
        </div>
      </Container>
    </>
  );
}
