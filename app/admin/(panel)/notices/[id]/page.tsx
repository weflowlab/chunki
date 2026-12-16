import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findNotice } from "@/components/admin/data";
import { NoticeForm } from "@/components/admin/forms";
import { AdminHeading, Loaded, Loading } from "@/components/admin/ui";
import { parseId } from "@/lib/validation";

type Props = PageProps<"/admin/notices/[id]">;

export default function EditNoticeFormPage({ params }: Props) {
  return (
    <>
      <AdminHeading title="공지사항 수정" />
      <Suspense fallback={<Loading />}><Edit params={params} /></Suspense>
    </>
  );
}

async function Edit({ params }: Pick<Props, "params">) {
  const id = parseId((await params).id);
  const result = await findNotice(id ?? 0);
  return (
    <Loaded result={result}>
      {(row) => {
        if (!row) notFound();
        return <NoticeForm key={JSON.stringify(row)} notice={row} />;
      }}
    </Loaded>
  );
}
