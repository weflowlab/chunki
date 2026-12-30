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
  const links = await getSocialLinks();
  // 입력칸은 처음 받은 값을 계속 들고 있으므로, 저장해서 주소가 바뀌면 새 값으로 다시 그린다.
  return <SocialForm key={Object.values(links).join("\n")} links={links} />;
}
