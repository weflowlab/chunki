import Link from "next/link";
import { Suspense } from "react";
import { listInquiries, pageNumber, PAGE_SIZE } from "@/components/admin/data";
import { formatDateTime } from "@/components/admin/format";
import { DeleteButton, StatusButton } from "@/components/admin/row-actions";
import { AdminHeading, Badge, Empty, Loaded, Loading, Pagination } from "@/components/admin/ui";
import { deleteInquiry } from "@/lib/actions/admin";

export default function InquiriesPage({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <AdminHeading title="문의 내역" />
      <Suspense fallback={<Loading />}><Inquiries searchParams={searchParams} /></Suspense>
    </>
  );
}

async function Inquiries({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const query = await searchParams;
  const status = query.status === "new" || query.status === "done" ? query.status : null;
  const page = pageNumber(query.page);
  const result = await listInquiries(status, page);
  return (
    <Loaded result={result}>
      {({ rows, newCount, doneCount }) => {
        const tabs = [
          { key: null, label: "전체", n: newCount + doneCount },
          { key: "new", label: "새 문의", n: newCount },
          { key: "done", label: "처리 완료", n: doneCount },
        ];
        const href = (s: string | null, p = 1) => `/admin?${new URLSearchParams({ ...(s && { status: s }), ...(p > 1 && { page: String(p) }) })}`;
        return (
          <>
            <nav aria-label="문의 상태" className="mb-5 grid w-fit auto-cols-fr grid-flow-col gap-2">
              {tabs.map((t) => (
                <Link key={t.label} href={href(t.key)} aria-current={t.key === status ? "page" : undefined} className="inline-flex min-h-11 items-center justify-center border border-line bg-white px-4 text-[15px] font-semibold aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">
                  {t.label} {t.n}
                </Link>
              ))}
            </nav>
            {rows.length === 0 ? <Empty>{status === "new" ? "새 문의가 없습니다." : "표시할 문의가 없습니다."}</Empty> : (
              <ul className="space-y-4">
                {rows.map((q) => (
                  <li key={q.id} className="border border-line bg-white p-5 sm:p-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <Badge strong={q.status === "new"}>{q.status === "new" ? "새 문의" : "처리 완료"}</Badge>
                      <h2 className="text-lg font-bold">{q.name}</h2>
                      <span className="text-[15px]">{q.category}</span>
                      <time dateTime={q.createdAt.toISOString()} className="text-sm text-muted sm:ml-auto">{formatDateTime(q.createdAt)}</time>
                    </div>
                    <p className="mt-2 flex flex-wrap gap-x-6">
                      <a href={`tel:${q.phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4">{q.phone}</a>
                      {q.email && <a href={`mailto:${q.email}`} className="inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4">{q.email}</a>}
                    </p>
                    <p className="mt-2 leading-relaxed whitespace-pre-wrap">{q.message}</p>
                    <div className="mt-5 flex gap-3 border-t border-line pt-5">
                      <StatusButton id={q.id} status={q.status} />
                      <DeleteButton action={deleteInquiry} id={q.id} name={`${q.name} 님의 문의`} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <Pagination page={page} size={PAGE_SIZE} total={status === "new" ? newCount : status === "done" ? doneCount : newCount + doneCount} href={(p) => href(status, p)} />
          </>
        );
      }}
    </Loaded>
  );
}
