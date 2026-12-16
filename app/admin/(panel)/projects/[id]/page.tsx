import { notFound } from "next/navigation";
import { Suspense } from "react";
import { canUploadPhotos, findProject } from "@/components/admin/data";
import { ProjectForm } from "@/components/admin/forms";
import { AdminHeading, Loaded, Loading } from "@/components/admin/ui";
import { parseId } from "@/lib/validation";

type Props = PageProps<"/admin/projects/[id]">;

export default function EditProjectFormPage({ params }: Props) {
  return (
    <>
      <AdminHeading title="시공실적 수정" />
      <Suspense fallback={<Loading />}><Edit params={params} /></Suspense>
    </>
  );
}

async function Edit({ params }: Pick<Props, "params">) {
  const id = parseId((await params).id);
  const result = await findProject(id ?? 0);
  const canUpload = await canUploadPhotos();
  return (
    <Loaded result={result}>
      {(row) => {
        if (!row) notFound();
        return <ProjectForm key={JSON.stringify(row)} project={row} canUpload={canUpload} />;
      }}
    </Loaded>
  );
}
