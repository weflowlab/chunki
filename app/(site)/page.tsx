import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero, type HeroSlide } from "@/components/home/hero";
import { ProductMosaic } from "@/components/home/product-mosaic";
import { OrganizationJsonLd } from "@/components/json-ld";
import { ButtonLink, Container, SectionTitle } from "@/components/ui";
import { getCourts, getNotices, getProjects } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | 체육시설 바닥재 시공·테니스장 운영` },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const dateFormat = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });

export default async function Home() {
  const [projects, courts, notices] = await Promise.all([getProjects(), getCourts(), getNotices()]);

  const slides: HeroSlide[] = [
    {
      title: "경기가 시작되는\n바닥을 만듭니다",
      description: "테니스장부터 육상트랙, 실내체육관까지. 1997년부터 체육시설 바닥재를 시공해 왔습니다.",
      image: "/images/site/net.webp",
      primary: { label: "시공실적 보기", href: "/projects" },
      secondary: { label: "시공 문의", href: "/contact" },
    },
    {
      title: `테니스장 ${courts.length}곳을\n직접 운영합니다`,
      description: "코트마다 다른 바닥과 이용 시간, 예약 방법을 한곳에서 확인하세요.",
      image: "/images/site/courts-aerial.webp",
      primary: { label: "테니스장 찾기", href: "/courts" },
      secondary: { label: "공지사항", href: "/notices" },
    },
    {
      title: "종목에 맞는\n바닥은 따로 있습니다",
      description: "사용할 종목과 실내외 환경에 맞춰 바닥재를 안내해 드립니다.",
      image: "/images/site/gymnasium.webp",
      imagePosition: "center 70%",
      primary: { label: "제품 살펴보기", href: "/products" },
      secondary: { label: "시공 문의", href: "/contact" },
    },
  ];

  return (
    <>
      <OrganizationJsonLd />
      <Hero heading={`${SITE.name}, 체육시설 바닥재 시공과 테니스장 운영`} slides={slides} />

      <section className="py-20 md:py-32">
        <Container>
          <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-[56px]">
            코트를 만드는 일,<br />코트를 운영하는 일
          </h2>
          <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-x-10">
            <div className="md:col-span-7">
              <div className="relative aspect-4/3 overflow-hidden">
                <Image src="/images/projects/455_1.webp" alt="관람석에서 내려다본 구미 금오테니스장의 파란색 코트" fill sizes="(min-width: 1360px) 740px, (min-width: 768px) 58vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-7 text-2xl font-bold md:text-3xl">체육시설 바닥재 시공</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted md:text-lg">
                학교와 지자체, 기업의 체육시설 바닥을 시공합니다. 지금까지의 시공실적 {projects.length.toLocaleString("ko-KR")}건을 공개하고 있습니다.
              </p>
              <Link href="/projects" className="mt-4 inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4 hover:text-navy">시공실적 전체 보기</Link>
            </div>
            <div className="md:col-span-5 md:pt-40">
              <div className="relative aspect-4/5 overflow-hidden">
                <Image src="/images/site/courts-two.webp" alt="" fill sizes="(min-width: 1360px) 520px, (min-width: 768px) 42vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-7 text-2xl font-bold md:text-3xl">테니스장 운영</h3>
              <p className="mt-3 leading-relaxed text-muted md:text-lg">
                하드코트와 인조잔디 코트를 갖춘 테니스장 {courts.length}곳을 운영합니다.
              </p>
              <Link href="/courts" className="mt-4 inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4 hover:text-navy">운영 테니스장 보기</Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-32">
        <Container>
          <SectionTitle title="어떤 시설을 준비하고 계신가요" className="mb-10 md:mb-16" />
          <ProductMosaic />
        </Container>
      </section>

      {projects.some((p) => p.images.length > 0) && (
        <section className="bg-mist py-20 md:py-32">
          <Container>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-16">
              <SectionTitle title="현장이 보여주는 실적" />
              <ButtonLink href="/projects" variant="outline">시공실적 전체 보기</ButtonLink>
            </div>
            <FeaturedProjects projects={projects} />
          </Container>
        </section>
      )}

      {courts.length > 0 && (
        <section className="bg-navy-deep py-20 text-white md:py-32">
          <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div>
              <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-[44px]">오늘은 어느<br />코트에서 칠까요</h2>
              <p className="mt-5 leading-relaxed text-white/80 md:text-lg">예약 방법과 주차 여부는 테니스장 안내에서 확인할 수 있습니다.</p>
              <ButtonLink href="/courts" variant="white" className="mt-8">테니스장 안내</ButtonLink>
            </div>
            <ul className="border-t border-white/40">
              {courts.map((court) => (
                <li key={court.id} className="grid gap-x-6 gap-y-1 border-b border-white/15 py-5 md:grid-cols-[1.3fr_1fr_1fr] md:items-baseline">
                  <h3 className="text-lg font-bold">{court.name}</h3>
                  <p className="text-[15px] text-white/80">{court.surface}</p>
                  <p className="text-[15px] text-white/80">{court.hours}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {notices.length > 0 && (
        <section className="py-20 md:py-28">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-6">
              <SectionTitle title="공지사항" />
              <Link href="/notices" className="inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4 hover:text-navy">전체 보기</Link>
            </div>
            <ul className="border-t border-ink">
              {notices.slice(0, 3).map((notice) => (
                <li key={notice.id} className="border-b border-line">
                  <Link href={`/notices/${notice.id}`} className="flex flex-col gap-1 py-5 hover:text-court md:flex-row md:items-baseline md:justify-between md:gap-8">
                    <span className="text-lg font-semibold">{notice.title}</span>
                    <time dateTime={notice.createdAt.toISOString()} className="shrink-0 text-[15px] text-muted">{dateFormat.format(notice.createdAt)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="bg-court py-16 text-white md:py-24">
        <Container className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-[44px]">시공을 계획하고 계신가요</h2>
            <p className="mt-4 text-base leading-relaxed md:text-lg">시설 종류와 위치, 대략의 면적을 알려주시면 상담이 빨라집니다.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={`tel:${SITE.tel}`} className="inline-flex min-h-11 items-center text-2xl font-bold hover:underline">{SITE.tel}</a>
            <ButtonLink href="/contact" variant="white">문의하기</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
