import { Suspense } from "react";
import { SocialForm } from "@/components/admin/forms";
import { AdminHeading, Loading } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { getSocialLinks } from "@/lib/data";

export default function AdminSocialPage() {
  return (
    <>
      <AdminHeading title="SNS 링크" />
      <p className="-mt-2 mb-6 text-[15px] text-muted">홈페이지 하단(푸터)에 보이는 인스타그램·네이버 블로그 아이콘의 연결 주소입니다.</p>
      <Suspense fallback={<Loading />}><Content /></Suspense>
    </>
  );
}

async function Content() {
  await requireAdmin();
  return <SocialForm links={await getSocialLinks()} />;
}
