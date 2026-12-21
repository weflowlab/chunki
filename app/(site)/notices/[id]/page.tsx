import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDate } from "@/components/admin/format";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { getNotice } from "@/lib/data";
import { parseId } from "@/lib/validation";

type Props = PageProps<"/notices/[id]">;

async function findNotice(params: Props["params"]) {
  const id = parseId((await params).id);
  return id ? getNotice(id) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const notice = await findNotice(params);
  if (!notice) return { title: "공지사항", robots: { index: false } };
  return {
    title: notice.title,
    description: notice.body.replace(/\s+/g, " ").slice(0, 120),
    alternates: { canonical: `/notices/${notice.id}` },
  };
}

/** 공지가 0건이면 generateStaticParams가 빈 배열이 되어 빌드가 실패하므로 Suspense로 요청 시 그린다. */
export default function NoticePage({ params }: Props) {
  return (
    <>
      <PageHero title="공지사항" image="/images/site/support-balls.webp" />
      <Container className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <Suspense fallback={<p role="status" className="min-h-80 text-muted">불러오는 중입니다.</p>}>
            <Article params={params} />
          </Suspense>
          <ButtonLink href="/notices" variant="outline" className="mt-12">목록으로</ButtonLink>
        </div>
      </Container>
    </>
  );
}

async function Article({ params }: { params: Props["params"] }) {
  const notice = await findNotice(params);
  if (!notice) notFound();
  return (
    <article>
      <header className="border-b-2 border-ink pb-8">
        <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-4xl">{notice.title}</h2>
        <time dateTime={notice.createdAt.toISOString()} className="mt-4 block text-muted">{formatDate(notice.createdAt)}</time>
      </header>
      <div className="border-b border-line py-10 text-[17px] leading-[1.8] whitespace-pre-wrap">{notice.body}</div>
    </article>
  );
}
