import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  description: "요청하신 페이지가 없거나 주소가 바뀌었습니다.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] items-center bg-navy-deep text-white">
        <Container className="pt-36 pb-20">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">페이지를 찾을 수 없습니다</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            주소가 바뀌었거나 삭제된 페이지입니다. 아래에서 다시 찾아보세요.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="white">홈으로</ButtonLink>
            <ButtonLink href="/products" variant="ghost">제품소개</ButtonLink>
            <ButtonLink href="/projects" variant="ghost">시공실적</ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
