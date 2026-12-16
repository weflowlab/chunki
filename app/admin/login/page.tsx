import { connection } from "next/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { Loading } from "@/components/admin/ui";
import { Logo } from "@/components/logo";
import { getAuthProblem, isAdmin } from "@/lib/auth";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-12">
      <div className="border border-line bg-white p-7 sm:p-10">
        <Logo className="h-9 text-navy" />
        <h1 className="mt-8 mb-7 text-2xl font-bold">관리자 로그인</h1>
        <Suspense fallback={<Loading />}>
          <LoginPanel />
        </Suspense>
      </div>
    </main>
  );
}

async function LoginPanel() {
  await connection();
  const problem = getAuthProblem();
  if (problem) {
    return (
      <div role="alert" className="border-l-4 border-[#c62828] bg-[#fdf1f1] px-5 py-4 leading-relaxed">
        <p className="font-bold">지금은 로그인할 수 없습니다</p>
        <p className="mt-1 text-[15px]">{problem} 서버 환경변수를 설정하고 다시 배포하면 로그인할 수 있습니다.</p>
      </div>
    );
  }
  if (await isAdmin()) redirect("/admin");
  return <LoginForm />;
}
