import { notFound } from "next/navigation";
import { Suspense } from "react";
import { canUploadPhotos, findDownload } from "@/components/admin/data";
import { DownloadForm } from "@/components/admin/forms";
import { AdminHeading, Loaded, Loading } from "@/components/admin/ui";
import { parseId } from "@/lib/validation";

type Props = PageProps<"/admin/downloads/[id]">;

export default function EditDownloadPage({ params }: Props) {
  return (
    <>
      <AdminHeading title="자료 수정" />
      <Suspense fallback={<Loading />}><Edit params={params} /></Suspense>
    </>
  );
}

async function Edit({ params }: Pick<Props, "params">) {
  const id = parseId((await params).id);
  const result = await findDownload(id ?? 0);
  const canUpload = await canUploadPhotos();
  return (
    <Loaded result={result}>
      {(row) => {
        if (!row) notFound();
        return <DownloadForm key={JSON.stringify(row)} item={row} canUpload={canUpload} />;
      }}
    </Loaded>
  );
}
