import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { listProjects, pageNumber, PAGE_SIZE, PROJECT_SORTS, projectSort } from "@/components/admin/data";
import { DeleteButton } from "@/components/admin/row-actions";
import { SortSelect } from "@/components/admin/sort-select";
import { AdminHeading, editClass, Empty, Loaded, Loading, Pagination, rowClass } from "@/components/admin/ui";
import { inputClass } from "@/components/contact/field-styles";
import { buttonClass } from "@/components/ui";
import { deleteProject } from "@/lib/actions/admin";

export default function AdminProjectsPage({ searchParams }: PageProps<"/admin/projects">) {
  return (
    <>
      <AdminHeading title="시공실적" action={{ label: "실적 추가", href: "/admin/projects/new" }} />
      <Suspense fallback={<Loading />}><Projects searchParams={searchParams} /></Suspense>
    </>
  );
}

async function Projects({ searchParams }: { searchParams: PageProps<"/admin/projects">["searchParams"] }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const page = pageNumber(params.page);
  const sort = projectSort(params.sort);
  const result = await listProjects(q, page, sort);
  return (
    <Loaded result={result}>
      {({ rows, total }) => (
        <>
          <Form action="/admin/projects" role="search" className="mb-5 grid grid-cols-[1fr_auto] gap-2 sm:grid-cols-[1fr_150px_auto]">
            <label htmlFor="project-search" className="sr-only">시공실적 검색</label>
            <input key={q} id="project-search" type="search" name="q" defaultValue={q} maxLength={100} placeholder="공사명, 발주처, 분야, 연도" className={`${inputClass} col-span-2 min-w-0 sm:col-span-1`} />
            <SortSelect key={sort} name="sort" label="정렬" defaultValue={sort}>
              {Object.entries(PROJECT_SORTS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </SortSelect>
            <button type="submit" className={buttonClass("primary", "min-w-32 shrink-0")}>검색</button>
          </Form>
          <p className="mb-3 flex min-h-11 items-center gap-4 text-[15px]">
            {q ? `“${q}” 검색 결과 ${total}건` : `전체 ${total}건`}
            {q && <Link href={sort === "new" ? "/admin/projects" : `/admin/projects?sort=${sort}`} className="inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4">전체 보기</Link>}
          </p>
          {rows.length === 0 ? <Empty>{q ? "검색 결과가 없습니다." : "등록된 시공실적이 없습니다."}</Empty> : (
            <ul className="border border-line bg-white">
              {rows.map((p) => (
                <li key={p.id} className={rowClass}>
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="relative h-16 w-21 shrink-0 bg-mist">
                      {p.images[0] ? <Image src={p.images[0]} alt="" fill unoptimized sizes="84px" className="object-cover" /> : <span className="flex h-full items-center justify-center text-xs text-muted">사진 없음</span>}
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold">{p.title}</h2>
                      <p className="mt-1 text-sm text-muted">{[p.year, p.client, p.category].filter(Boolean).join(" / ")}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/projects/${p.id}`} className={editClass} aria-label={`${p.title} 수정`}>수정</Link>
                    <DeleteButton action={deleteProject} id={p.id} name={p.title} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          <Pagination page={page} size={PAGE_SIZE} total={total} href={(n) => `/admin/projects?${new URLSearchParams({ ...(q && { q }), ...(sort !== "new" && { sort }), page: String(n) })}`} />
        </>
      )}
    </Loaded>
  );
}
