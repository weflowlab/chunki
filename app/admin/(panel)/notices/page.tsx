import Link from "next/link";
import { Suspense } from "react";
import { listNotices } from "@/components/admin/data";
import { formatDate } from "@/components/admin/format";
import { DeleteButton } from "@/components/admin/row-actions";
import { AdminHeading, Badge, editClass, Empty, Loaded, Loading, rowClass } from "@/components/admin/ui";
import { deleteNotice } from "@/lib/actions/admin";

export default function AdminNoticesPage() {
  return (
    <>
      <AdminHeading title="공지사항" action={{ label: "공지 쓰기", href: "/admin/notices/new" }} />
      <Suspense fallback={<Loading />}><Notices /></Suspense>
    </>
  );
}

async function Notices() {
  return (
    <Loaded result={await listNotices()}>
      {(rows) => rows.length === 0 ? <Empty>등록된 공지사항이 없습니다.</Empty> : (
        <ul className="border border-line bg-white">
          {rows.map((n) => (
            <li key={n.id} className={rowClass}>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold">{n.title}</h2>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
                  {n.pinned && <Badge strong>상단 고정</Badge>}
                  <Badge>{n.published ? "공개" : "비공개"}</Badge>
                  <time dateTime={n.createdAt.toISOString()}>{formatDate(n.createdAt)}</time>
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/notices/${n.id}`} className={editClass} aria-label={`${n.title} 수정`}>수정</Link>
                <DeleteButton action={deleteNotice} id={n.id} name={n.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Loaded>
  );
}
