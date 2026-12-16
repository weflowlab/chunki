import { Suspense } from "react";
import { NoticeForm } from "@/components/admin/forms";
import { AdminHeading, Loading } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export default function NewNoticePage() {
  return (
    <>
      <AdminHeading title="공지 쓰기" />
      <Suspense fallback={<Loading />}><New /></Suspense>
    </>
  );
}

async function New() {
  await requireAdmin();
  return <NoticeForm />;
}
