"use client";

import { useEffect } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { buttonClass, ButtonLink, Container } from "@/components/ui";
import { SITE } from "@/lib/site";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] items-center bg-navy-deep text-white">
        <Container className="pt-36 pb-20">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">화면을 불러오지 못했습니다</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            잠시 후 다시 시도해 주세요. 문제가 계속되면{" "}
            <a href={`tel:${SITE.tel}`} className="font-semibold underline">{SITE.tel}</a>로 연락해 주세요.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={() => retry()} className={buttonClass("white")}>다시 시도</button>
            <ButtonLink href="/" variant="ghost">홈으로</ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
