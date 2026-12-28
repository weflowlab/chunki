import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findLicense } from "@/components/admin/data";
import { LicenseForm } from "@/components/admin/forms";
import { AdminHeading, Loaded, Loading } from "@/components/admin/ui";
import { parseId } from "@/lib/validation";

type Props = PageProps<"/admin/certificates/licenses/[id]">;

export default function EditLicensePage({ params }: Props) {
  return (
    <>
      <AdminHeading title="면허 수정" />
      <Suspense fallback={<Loading />}><Edit params={params} /></Suspense>
    </>
  );
}

async function Edit({ params }: Pick<Props, "params">) {
  const id = parseId((await params).id);
  return (
    <Loaded result={await findLicense(id ?? 0)}>
      {(row) => {
        if (!row) notFound();
        return <LicenseForm key={JSON.stringify(row)} item={row} />;
      }}
    </Loaded>
  );
}
