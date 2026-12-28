"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { buttonClass, Container } from "@/components/ui";
import { PhotoGrid } from "./photo-grid";
import { ProjectTable } from "./project-table";
import type { ProjectItem } from "./types";

const PHOTO_STEP = { first: 8, more: 9 };
const ROW_STEP = 30;
const NO_YEAR = "none";

type Sort = "new" | "old";
type Filters = { category: string; year: string; q: string; photo: boolean; sort: Sort };

/** 정적 HTML에는 조건 없는 목록이 들어가고, 브라우저에서 URL 조건을 적용한다. */
export function ProjectExplorer({ projects }: { projects: ProjectItem[] }) {
  return (
    <Suspense fallback={<Explorer projects={projects} query="" />}>
      <ExplorerFromUrl projects={projects} />
    </Suspense>
  );
}

function ExplorerFromUrl({ projects }: { projects: ProjectItem[] }) {
  return <Explorer projects={projects} query={useSearchParams().toString()} />;
}

const normalize = (s: string) => s.normalize("NFC").toLowerCase().replace(/\s+/g, "");

function writeUrl(next: Filters) {
  const params = new URLSearchParams();
  if (next.category) params.set("category", next.category);
  if (next.year) params.set("year", next.year);
  if (next.q) params.set("q", next.q);
  if (next.photo) params.set("photo", "1");
  if (next.sort === "old") params.set("sort", "old");
  const search = params.toString();
  window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
}

function Explorer({ projects, query }: { projects: ProjectItem[]; query: string }) {
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [shown, setShown] = useState({ query, photos: PHOTO_STEP.first, rows: ROW_STEP });

  const { categories, years, hasNoYear } = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return {
      categories: [...counts].sort((a, b) => Number(a[0] === "기타") - Number(b[0] === "기타") || b[1] - a[1]),
      years: [...new Set(projects.flatMap((p) => p.year ?? []))].sort((a, b) => b - a),
      hasNoYear: projects.some((p) => p.year === undefined),
    };
  }, [projects]);

  const filters = useMemo<Filters>(() => {
    const params = new URLSearchParams(query);
    const category = params.get("category") ?? "";
    const year = params.get("year") ?? "";
    return {
      category: categories.some(([c]) => c === category) ? category : "",
      year: year === NO_YEAR || years.includes(Number(year)) ? year : "",
      q: params.get("q") ?? "",
      photo: params.get("photo") === "1",
      sort: params.get("sort") === "old" ? "old" : "new",
    };
  }, [query, categories, years]);

  const { photos, rows } = useMemo(() => {
    const q = normalize(filters.q);
    const matched = projects.filter(
      (p) =>
        (!filters.category || p.category === filters.category) &&
        (!filters.year || (filters.year === NO_YEAR ? p.year === undefined : p.year === Number(filters.year))) &&
        (!q || normalize(p.title).includes(q) || normalize(p.client ?? "").includes(q)),
    );
    // 받은 목록은 최신순(연도 내림차순, 같은 해는 나중 등록 순)이다. 오래된순은 연도 오름차순으로 다시 정렬하고 연도 미상은 맨 뒤에 둔다.
    if (filters.sort === "old") matched.sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity) || a.id - b.id);
    return { photos: matched.filter((p) => p.images), rows: filters.photo ? [] : matched.filter((p) => !p.images) };
  }, [projects, filters]);

  // 조건이 바뀌면 더 보기로 늘린 개수는 처음으로 돌아간다.
  const limit = shown.query === query ? shown : { query, photos: PHOTO_STEP.first, rows: ROW_STEP };

  // 뒤로 가기나 링크로 검색어가 바뀐 경우 입력란도 맞춘다.
  useEffect(() => {
    const el = input.current;
    if (el && document.activeElement !== el) el.value = filters.q;
  }, [filters.q]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (patch: Partial<Filters>) => {
    clearTimeout(timer.current);
    writeUrl({ ...filters, q: input.current?.value.trim() ?? filters.q, ...patch });
  };

  const onSearch = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update({}), 250);
  };

  const reset = () => {
    if (input.current) input.current.value = "";
    update({ category: "", year: "", q: "", photo: false });
    input.current?.focus();
  };

  // 새로 나타난 첫 항목으로 포커스를 옮겨 키보드 이용자가 이어서 볼 수 있게 한다.
  const showMore = (kind: "photos" | "rows") => {
    const firstNew = kind === "photos" ? `photo-${photos[limit.photos].id}` : `row-${rows[limit.rows].id}`;
    flushSync(() => setShown({ ...limit, [kind]: limit[kind] + (kind === "photos" ? PHOTO_STEP.more : ROW_STEP) }));
    document.getElementById(firstNew)?.focus({ preventScroll: true });
  };

  const total = photos.length + rows.length;
  const filtered = Boolean(filters.category || filters.year || filters.q || filters.photo);

  return (
    <>
      <section aria-label="시공실적 검색" className="border-b border-line">
        <Container className="pt-8 pb-6 md:pt-12 md:pb-8">
          <div role="group" aria-label="종류" className="-mx-5 flex gap-x-6 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0 lg:justify-between lg:gap-x-4 [&::-webkit-scrollbar]:hidden">
            {[["", projects.length] as [string, number], ...categories].map(([name, count]) => (
              <button
                key={name}
                type="button"
                aria-pressed={filters.category === name}
                onClick={() => update({ category: name })}
                className="min-h-12 shrink-0 border-b-3 border-transparent text-[17px] font-semibold whitespace-nowrap text-muted -outline-offset-3 hover:text-ink aria-pressed:border-navy aria-pressed:text-navy"
              >
                {name || "전체"} <span className="text-sm font-medium tabular-nums">{count}</span>
              </button>
            ))}
          </div>
          <form role="search" onSubmit={(e) => { e.preventDefault(); update({}); }} className="mt-6 grid gap-3 sm:grid-cols-[1fr_320px] lg:grid-cols-[minmax(0,480px)_340px_auto]">
            <div>
              <label htmlFor="project-q" className="sr-only">공사명 또는 발주처</label>
              <input ref={input} id="project-q" type="search" defaultValue={filters.q} onChange={onSearch} placeholder="공사명 또는 발주처" autoComplete="off" enterKeyHint="search" className="h-13 w-full border border-[#858ba0] bg-white px-4 text-base placeholder:text-muted" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Dropdown id="project-year" label="연도" value={filters.year} onChange={(year) => update({ year })}>
                <option value="">모든 연도</option>
                {years.map((y) => <option key={y} value={y}>{y}년</option>)}
                {hasNoYear && <option value={NO_YEAR}>연도 미상</option>}
              </Dropdown>
              <Dropdown id="project-sort" label="정렬" value={filters.sort} onChange={(sort) => update({ sort: sort === "old" ? "old" : "new" })}>
                <option value="new">최신순</option>
                <option value="old">오래된순</option>
              </Dropdown>
            </div>
            <label className="flex min-h-13 cursor-pointer items-center gap-3 text-base font-medium lg:ml-4">
              <input type="checkbox" checked={filters.photo} onChange={(e) => update({ photo: e.target.checked })} className="size-5 accent-navy" />
              사진 있는 현장만 보기
            </label>
          </form>
        </Container>
      </section>

      <Container className="pt-8 pb-20 md:pb-28">
        <div className="flex min-h-11 flex-wrap items-center gap-x-5">
          <p aria-live="polite" className="text-[17px]">
            {filtered ? "조건에 맞는 실적" : "전체 실적"} <strong className="text-navy tabular-nums">{total}건</strong>
          </p>
          {filtered && <button type="button" onClick={reset} className="min-h-11 text-[15px] font-semibold text-court underline underline-offset-4">조건 초기화</button>}
        </div>

        {total === 0 && (
          <div className="mt-8 border-y border-line py-20 text-center">
            <p className="text-xl font-bold">조건에 맞는 실적이 없습니다.</p>
            <p className="mt-2 text-muted">검색어를 줄이거나 종류와 연도를 바꿔 보세요.</p>
          </div>
        )}

        {photos.length > 0 && (
          <section aria-labelledby="photo-heading" className="mt-10">
            <h2 id="photo-heading" className="text-3xl font-bold tracking-tight md:text-[40px]">현장 사진</h2>
            <div className="mt-8">
              <PhotoGrid projects={photos} visible={limit.photos} lead />
            </div>
            {photos.length > limit.photos && (
              <MoreButton label="사진 더 보기" shown={limit.photos} total={photos.length} onClick={() => showMore("photos")} />
            )}
          </section>
        )}

        {rows.length > 0 && (
          <section aria-labelledby="list-heading" className="mt-20 md:mt-28">
            <h2 id="list-heading" className="text-3xl font-bold tracking-tight md:text-[40px]">{photos.length > 0 ? "그 밖의 시공실적" : "시공실적 목록"}</h2>
            <ProjectTable rows={rows.slice(0, limit.rows)} />
            {rows.length > limit.rows && (
              <MoreButton label="실적 더 보기" shown={limit.rows} total={rows.length} onClick={() => showMore("rows")} />
            )}
          </section>
        )}
      </Container>
    </>
  );
}

function Dropdown({ id, label, value, onChange, children }: { id: string; label: string; value: string; onChange: (value: string) => void; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <div className="relative">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="h-13 w-full cursor-pointer appearance-none border border-[#858ba0] bg-white pr-11 pl-4 text-base transition-colors hover:border-navy focus:border-navy">
          {children}
        </select>
        <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 fill-none stroke-current stroke-[1.75] text-navy [stroke-linecap:round] [stroke-linejoin:round]"><path d="m4 6 4 4 4-4" /></svg>
      </div>
    </div>
  );
}

function MoreButton({ label, shown, total, onClick }: { label: string; shown: number; total: number; onClick: () => void }) {
  return (
    <div className="mt-12 text-center">
      <button type="button" onClick={onClick} className={buttonClass("outline", "w-full sm:w-auto sm:min-w-64")}>
        {label} <span className="ml-2 font-medium tabular-nums">{shown} / {total}</span>
      </button>
    </div>
  );
}
