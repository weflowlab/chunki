import { Suspense } from "react";
import { LicenseForm } from "@/components/admin/forms";
import { AdminHeading, Loading } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export default function NewLicensePage() {
  return (
    <>
      <AdminHeading title="면허 추가" />
      <Suspense fallback={<Loading />}><New /></Suspense>
    </>
  );
}

async function New() {
  await requireAdmin();
  return <LicenseForm />;
}
