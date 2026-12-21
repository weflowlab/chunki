import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { buttonClass, Container, PageHero } from "@/components/ui";
import { formatBytes } from "@/components/admin/format";
import { getDownloads } from "@/lib/data";

export const metadata: Metadata = {
  title: "자료실",
  description: "천기산업개발 체육시설 바닥재 카탈로그와 제품별 제안서, 시방서를 내려받을 수 있습니다.",
  alternates: { canonical: "/downloads" },
};

export default async function DownloadsPage() {
  const downloads = await getDownloads();
  return (
    <>
      <PageHero title="자료실" description="바닥재 카탈로그와 제품별 제안서를 PDF로 내려받을 수 있습니다." image="/images/site/support-balls.webp" />
      <Container className="py-16 md:py-24">
        {downloads.length === 0 ? (
          <div className="border-y border-line py-20 text-center md:py-28">
            <h2 className="text-2xl font-bold">등록된 자료가 없습니다</h2>
            <p className="mt-3 text-muted">필요한 자료가 있으면 문의해 주세요.</p>
          </div>
        ) : (
        <ul className="border-t-2 border-ink">
          {downloads.map((d) => (
            <li key={d.id} className="flex flex-col gap-5 border-b border-line py-7 md:flex-row md:items-center md:gap-10 md:py-8">
              <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-[10px] bg-court/10 text-court">
                <svg viewBox="0 0 24 24" className="size-8 fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                  <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z" />
                  <path d="M14 2.5V8h5.5" />
                  <text x="12" y="17.2" textAnchor="middle" className="fill-current stroke-none text-[5.6px] font-bold tracking-tight">PDF</text>
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg leading-snug font-bold md:text-xl">
                  <a href={d.url} target="_blank" rel="noopener noreferrer" className="hover:text-court">
                    {d.title}<span className="sr-only"> (PDF, 새 창)</span>
                  </a>
                </h2>
                {d.description && <p className="mt-2 leading-relaxed text-muted">{d.description}</p>}
                <p className="mt-2 text-sm text-muted tabular-nums">PDF · {formatBytes(d.size)}{d.pages ? ` · ${d.pages}쪽` : ""}</p>
              </div>
              <a href={d.url} download={d.fileName} target="_blank" rel="noopener noreferrer" aria-label={`${d.title} 내려받기 (PDF ${formatBytes(d.size)})`} className={buttonClass("outline", "shrink-0 gap-2")}>
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M8 2v8m-3.5-3.5L8 10l3.5-3.5M3 13h10" /></svg>
                내려받기
              </a>
            </li>
          ))}
        </ul>
        )}
        <CtaBanner className="mt-14" title="필요한 자료가 없으신가요?" description="필요한 자료를 알려주시면 확인 후 연락드립니다." />
      </Container>
    </>
  );
}
