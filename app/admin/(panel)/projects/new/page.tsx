import { Suspense } from "react";
import { canUploadPhotos } from "@/components/admin/data";
import { ProjectForm } from "@/components/admin/forms";
import { AdminHeading, Loading } from "@/components/admin/ui";

export default function NewProjectPage() {
  return (
    <>
      <AdminHeading title="시공실적 추가" />
      <Suspense fallback={<Loading />}><New /></Suspense>
    </>
  );
}

async function New() {
  return <ProjectForm canUpload={await canUploadPhotos()} />;
}
