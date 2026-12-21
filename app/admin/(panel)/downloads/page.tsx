import Link from "next/link";
import { Suspense } from "react";
import { listDownloads } from "@/components/admin/data";
import { formatBytes, formatDate } from "@/components/admin/format";
import { DeleteButton } from "@/components/admin/row-actions";
import { AdminHeading, Badge, editClass, Empty, Loaded, Loading, rowClass } from "@/components/admin/ui";
import { deleteDownload } from "@/lib/actions/admin";

export default function AdminDownloadsPage() {
  return (
    <>
      <AdminHeading title="자료실" action={{ label: "자료 추가", href: "/admin/downloads/new" }} />
      <Suspense fallback={<Loading />}><Downloads /></Suspense>
    </>
  );
}

async function Downloads() {
  return (
    <Loaded result={await listDownloads()}>
      {(rows) => rows.length === 0 ? <Empty>등록된 자료가 없습니다.</Empty> : (
        <ul className="border border-line bg-white">
          {rows.map((d) => (
            <li key={d.id} className={rowClass}>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold">{d.title}</h2>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
                  <Badge>{d.published ? "공개" : "비공개"}</Badge>
                  <span>PDF · {formatBytes(d.size)}{d.pages ? ` · ${d.pages}쪽` : ""}</span>
                  <time dateTime={d.createdAt.toISOString()}>{formatDate(d.createdAt)}</time>
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/downloads/${d.id}`} className={editClass} aria-label={`${d.title} 수정`}>수정</Link>
                <DeleteButton action={deleteDownload} id={d.id} name={d.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Loaded>
  );
}
