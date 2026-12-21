import { Suspense } from "react";
import { canUploadPhotos } from "@/components/admin/data";
import { DownloadForm } from "@/components/admin/forms";
import { AdminHeading, Loading } from "@/components/admin/ui";

export default function NewDownloadPage() {
  return (
    <>
      <AdminHeading title="자료 추가" />
      <Suspense fallback={<Loading />}><New /></Suspense>
    </>
  );
}

async function New() {
  return <DownloadForm canUpload={await canUploadPhotos()} />;
}
