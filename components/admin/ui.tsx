import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui";
import type { Result } from "./data";

export function AdminHeading({ title, action }: { title: string; action?: { label: string; href: string } }) {
  return (
    <div className="mb-7 flex min-h-12 flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {action && <ButtonLink href={action.href} className="min-w-32">{action.label}</ButtonLink>}
    </div>
  );
}

export function Loading() {
  return <p role="status" className="py-20 text-center text-muted">불러오는 중입니다.</p>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="border border-line bg-white px-5 py-16 text-center text-muted">{children}</p>;
}

const PROBLEMS = {
  "no-db": ["데이터베이스가 연결되지 않았습니다", "서버 설정(DATABASE_URL)을 마치면 이곳에서 내용을 보고 수정할 수 있습니다. 지금 홈페이지에는 처음에 등록한 내용이 표시됩니다."],
  error: ["정보를 불러오지 못했습니다", "잠시 후 새로고침해 주세요. 계속되면 홈페이지 관리 업체에 알려 주세요."],
} as const;

/** 조회에 실패했으면 이유를, 성공했으면 내용을 보여준다. */
export function Loaded<T>({ result, children }: { result: Result<T>; children: (data: T) => ReactNode }) {
  if ("data" in result) return children(result.data);
  const [title, text] = PROBLEMS[result.problem];
  return (
    <div role="alert" className="border-l-4 border-navy bg-white px-6 py-7">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
    </div>
  );
}

export const rowClass = "flex flex-col gap-4 border-b border-line p-5 last:border-b-0 sm:flex-row sm:items-center";
export const editClass = "inline-flex min-h-11 items-center justify-center border border-navy bg-white px-4 text-sm font-semibold text-navy hover:bg-mist";

export function Badge({ strong, children }: { strong?: boolean; children: ReactNode }) {
  return <span className={`inline-block shrink-0 px-2 py-1 text-xs font-semibold ${strong ? "bg-navy text-white" : "bg-[#e6e9f1] text-ink"}`}>{children}</span>;
}

export function Pagination({ page, total, size, href }: { page: number; total: number; size: number; href: (page: number) => string }) {
  const last = Math.max(1, Math.ceil(total / size));
  if (last === 1 && page === 1) return null;
  return (
    <nav aria-label="페이지 이동" className="mt-6 flex items-center justify-center gap-4">
      {page > 1 && <Link href={href(Math.min(page - 1, last))} className={editClass}>이전</Link>}
      <span className="text-[15px]">{page} / {last}쪽</span>
      {page < last && <Link href={href(page + 1)} className={editClass}>다음</Link>}
    </nav>
  );
}
