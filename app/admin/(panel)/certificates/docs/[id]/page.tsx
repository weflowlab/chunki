import { notFound } from "next/navigation";
import { Suspense } from "react";
import { canUploadPhotos, findCertificate, listCertificateGroups } from "@/components/admin/data";
import { CertificateForm } from "@/components/admin/forms";
import { AdminHeading, Loaded, Loading } from "@/components/admin/ui";
import { parseId } from "@/lib/validation";

type Props = PageProps<"/admin/certificates/docs/[id]">;

export default function EditCertificatePage({ params }: Props) {
  return (
    <>
      <AdminHeading title="인증 자료 수정" />
      <Suspense fallback={<Loading />}><Edit params={params} /></Suspense>
    </>
  );
}

async function Edit({ params }: Pick<Props, "params">) {
  const id = parseId((await params).id);
  const [result, groups, canUpload] = await Promise.all([findCertificate(id ?? 0), listCertificateGroups(), canUploadPhotos()]);
  return (
    <Loaded result={result}>
      {(row) => {
        if (!row) notFound();
        return <CertificateForm key={JSON.stringify(row)} item={row} groups={"data" in groups ? groups.data : []} canUpload={canUpload} />;
      }}
    </Loaded>
  );
}
