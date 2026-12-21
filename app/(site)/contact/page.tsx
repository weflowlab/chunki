import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { Container, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";
import { inquiryPrefill } from "@/lib/validation";

export const metadata: Metadata = {
  title: "문의하기",
  description: "테니스장과 체육시설 바닥재 시공, 유지보수, 테니스장 이용에 관한 문의를 남겨 주세요. 전화와 이메일로도 문의할 수 있습니다.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "전화", text: SITE.tel, href: `tel:${SITE.tel}` },
  { label: "이메일", text: SITE.email, href: `mailto:${SITE.email}` },
  { label: "인스타그램", text: `@${SITE.instagram.split("/").pop()}`, href: SITE.instagram },
];

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <>
      <PageHero title="문의하기" description={"시공과 유지보수, 테니스장 이용에 관해\n궁금한 점을 남겨 주세요."} image="/images/site/contact-net.webp" />
      <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_360px] lg:gap-24">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="mb-10 text-3xl font-bold tracking-tight">문의 남기기</h2>
          <Suspense fallback={<div className="min-h-[820px]" role="status"><span className="sr-only">문의 양식을 불러오는 중입니다.</span></div>}>
            <Form searchParams={searchParams} />
          </Suspense>
        </section>
        <section aria-labelledby="direct-title" className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="direct-title" className="text-2xl font-bold tracking-tight">직접 연락하기</h2>
          <dl className="mt-6 border-t border-ink">
            {channels.map((c) => (
              <div key={c.label} className="border-b border-line py-4">
                <dt className="text-sm text-muted">{c.label}</dt>
                <dd>
                  <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="inline-flex min-h-11 items-center text-xl font-bold hover:text-court">{c.text}</a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </>
  );
}

async function Form({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const prefill = inquiryPrefill((await searchParams).category);
  return <ContactForm key={prefill.category + prefill.message} {...prefill} />;
}
