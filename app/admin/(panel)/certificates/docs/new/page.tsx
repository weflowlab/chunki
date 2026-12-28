import { Suspense } from "react";
import { canUploadPhotos, listCertificateGroups } from "@/components/admin/data";
import { CertificateForm } from "@/components/admin/forms";
import { AdminHeading, Loading } from "@/components/admin/ui";

export default function NewCertificatePage() {
  return (
    <>
      <AdminHeading title="인증 자료 추가" />
      <Suspense fallback={<Loading />}><New /></Suspense>
    </>
  );
}

async function New() {
  const [groups, canUpload] = await Promise.all([listCertificateGroups(), canUploadPhotos()]);
  return <CertificateForm groups={"data" in groups ? groups.data : []} canUpload={canUpload} />;
}
