import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { Header } from "@/components/header";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  description: "요청하신 페이지가 없거나 주소가 바뀌었습니다.",
};

export default function NotFound() {
  return (
    <>
      <Header solid />
      <main className="flex min-h-[70vh] items-center bg-white text-ink">
        <Container className="pt-36 pb-20">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">페이지를 찾을 수 없습니다</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            주소가 바뀌었거나 삭제된 페이지입니다.<br className="sm:hidden" /> 아래에서 다시 찾아보세요.
          </p>
          {/* inline-grid의 두 칸은 더 긴 글자(문의하기)에 맞춰 같은 너비가 된다. */}
          <div className="mt-10 inline-grid grid-cols-2 gap-3">
            <ButtonLink href="/">홈으로</ButtonLink>
            <ButtonLink href="/contact" variant="outline">문의하기</ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
