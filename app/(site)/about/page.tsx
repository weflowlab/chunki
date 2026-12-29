import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Container, PageHero, SectionTitle } from "@/components/ui";
import { getCourts } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "회사소개",
  description: "1997년 설립된 체육시설 바닥재 시공 기업 천기산업개발의 인사말, 회사개요, 연혁입니다.",
  alternates: { canonical: "/about" },
};

const HISTORY = [
  { year: "1997", items: ["천기산업개발 주식회사 설립"] },
  { year: "1998", items: ["토공사업 면허 취득", "도장공사업 면허 취득"] },
  { year: "2000", items: ["실내건축공사업 면허 취득"] },
  { year: "2001", items: ["자본금 4억 원으로 증자"] },
];

export default async function AboutPage() {
  const courts = await getCourts();
  const overview: [string, React.ReactNode][] = [
    ["회사명", SITE.legalName],
    ["대표자", SITE.ceo],
    ["설립일", "1997년 12월 24일"],
    ["업태", "건설"],
    ["종목", "체육시설, 도장, 실내건축"],
    ["사업 분야", `체육시설 바닥재 시공, 테니스장 운영(${courts.length}곳)`],
    ["사업자등록번호", SITE.bizNo],
    ["소재지", SITE.address],
    ["전화", <a key="tel" href={`tel:${SITE.tel}`} className="hover:text-court hover:underline">{SITE.tel}</a>],
    ["이메일", <a key="email" href={`mailto:${SITE.email}`} className="hover:text-court hover:underline">{SITE.email}</a>],
  ];

  return (
    <>
      <PageHero title="회사소개" description="1997년부터 체육시설의 바닥을 시공해 왔습니다." image="/images/site/about-hero.webp" imagePosition="center 40%" />

      <section className="py-20 md:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-[44px] lg:col-span-7">
            안정된 기술력과 경험으로<br />체육시설의 기반을 다집니다
          </h2>
          {/* 넓은 화면에서는 스크롤을 따라 내려와 인사말 마지막 줄(회사명)에서 멈춘다. */}
          <div className="lg:col-span-5 lg:row-span-2">
            <div className="relative aspect-4/3 overflow-hidden lg:sticky lg:top-28">
              <Image src="/images/site/about-intro.webp" alt="인하대학교 테니스장의 파란색 하드코트와 관리동" fill sizes="(min-width: 1360px) 520px, (min-width: 1024px) 40vw, 100vw" className="object-cover object-[center_58%]" />
            </div>
          </div>
          <div className="max-w-2xl space-y-6 text-[17px] leading-[1.85] lg:col-span-7">
            <p>천기산업개발을 찾아주신 여러분께 감사드립니다.</p>
            <p>저희는 국민 체력 향상과 체육 기반 확충에 보탬이 되고자 설립한 회사입니다. 그동안 대구 유니버시아드 테니스장과 제87회 김천 전국체전 테니스장, 은평구립 인조잔디 축구장, 금산군 종합운동장 육상트랙, 남서울대학교 체육관 등 여러 체육시설 공사를 수행했습니다.</p>
            <p>테니스장과 다목적구장, 인라인스케이트장 같은 실외 시설은 물론 실내 체육시설도 시공합니다.</p>
            <p>앞으로도 설계부터 시공까지 맡은 일을 빈틈없이 수행하고, 시공이 끝난 뒤에도 책임을 다하겠습니다. 변함없는 관심과 조언을 부탁드립니다.</p>
            <p className="pt-2 text-xl font-bold">{SITE.legalName}</p>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <SectionTitle title="회사개요" />
          <dl className="border-t border-ink">
            {overview.map(([label, value]) => (
              <div key={label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="text-[15px] font-semibold text-muted">{label}</dt>
                <dd className="text-[17px]">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <SectionTitle title="연혁" />
          <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {HISTORY.map(({ year, items }) => (
              <li key={year} className="border-t-2 border-navy pt-5">
                <p className="text-3xl font-bold text-navy md:text-4xl">{year}</p>
                <ul className="mt-4 space-y-1.5 text-[17px]">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-16 border-t border-line pt-10">
            <div className="grid w-fit grid-cols-2 gap-3">
              <ButtonLink href="/about/certificates">면허·인증 보기</ButtonLink>
              <ButtonLink href="/about/location" variant="outline">오시는길</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
