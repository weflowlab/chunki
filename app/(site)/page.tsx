import type { Metadata } from "next";
import Link from "next/link";
import { CourtList } from "@/components/home/court-list";
import { Hero, type HeroSlide } from "@/components/home/hero";
import { ProjectShowcase, type ShowcaseItem, type ShowcaseTab } from "@/components/home/project-showcase";
import { SectionHead } from "@/components/home/section-head";
import { SolutionCards } from "@/components/home/solution-cards";
import { OrganizationJsonLd } from "@/components/json-ld";
import { ButtonLink, Container } from "@/components/ui";
import { products } from "@/data/products";
import { getCourts, getNotices, getProjects, type PublicProject } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | 체육시설 바닥재 시공·테니스장 운영` },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const dateFormat = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });

/** '전체' 탭에서 먼저 보여줄 대표 실적과 사용할 사진 순서. 없으면 사진이 있는 최신 실적으로 채운다. */
const PICKS = [
  { id: 485, photo: 1 },
  { id: 416, photo: 1 },
  { id: 484, photo: 0 },
  { id: 470, photo: 0 },
];
const PER_TAB = 6;
const CATEGORY_TABS = 4;

function toItem(p: PublicProject, photo = 0): ShowcaseItem {
  return { id: p.id, title: p.title, category: p.category, client: p.client ?? "", year: p.year ?? null, src: p.images[photo] ?? p.images[0] };
}

function showcaseTabs(projects: PublicProject[]): ShowcaseTab[] {
  const withPhoto = projects.filter((p) => p.images.length > 0);
  const picked = PICKS.flatMap(({ id, photo }) => {
    const p = withPhoto.find((x) => x.id === id);
    return p ? [toItem(p, photo)] : [];
  });
  const rest = withPhoto.filter((p) => !picked.some((x) => x.id === p.id)).map((p) => toItem(p));
  const all = [...picked, ...rest].slice(0, PER_TAB);

  const counts = new Map<string, number>();
  for (const p of withPhoto) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  const categories = [...counts].sort((a, b) => b[1] - a[1]).slice(0, CATEGORY_TABS).map(([c]) => c);

  return [
    { label: "전체", href: "/projects", items: all },
    ...categories.map((c) => ({
      label: c,
      href: `/projects?category=${encodeURIComponent(c)}`,
      items: withPhoto.filter((p) => p.category === c).slice(0, PER_TAB).map((p) => toItem(p)),
    })),
  ];
}

/* TODO(고객 확인): 실제 시공 절차와 맞는지 확인받기. 확인 전까지 구체적인 주장은 넣지 않는다. */
const PROCESS = [
  { title: "상담 문의", description: "시설 종류와 위치, 대략의 면적을 알려주시면 상담을 시작합니다." },
  { title: "현장 확인", description: "현장을 찾아 기존 바닥과 기층 상태, 배수 여건을 살핍니다." },
  { title: "바닥재 제안 · 견적", description: "종목과 실내외 환경, 예산에 맞는 바닥재를 제안하고 견적을 드립니다." },
  { title: "시공", description: "기층 정리부터 표층 마감, 라인 마킹까지 진행합니다." },
  { title: "준공 · 관리", description: "준공 후에도 손상된 부위는 부분 보수로 관리할 수 있습니다." },
];

export default async function Home() {
  const [projects, courts, notices] = await Promise.all([getProjects(), getCourts(), getNotices()]);
  const tabs = showcaseTabs(projects);

  const slides: HeroSlide[] = [
    {
      eyebrow: "Sports Flooring Since 1997",
      title: "경기가 시작되는\n바닥을 만듭니다",
      description: "테니스장부터 육상트랙, 실내체육관까지.\n1997년부터 체육시설 바닥재를 시공해 왔습니다.",
      image: "/images/site/hero-stadium-court.webp",
      primary: { label: "시공실적 보기", href: "/projects" },
      secondary: { label: "시공 문의", href: "/contact" },
    },
    {
      eyebrow: "Tennis Court Operation",
      title: `테니스장 ${courts.length}곳을\n직접 운영합니다`,
      description: "코트마다 다른 바닥과 이용 시간, 예약 방법을 한곳에서 확인하세요.",
      image: "/images/site/hero-courts-aerial.webp",
      primary: { label: "테니스장 찾기", href: "/courts" },
      secondary: { label: "공지사항", href: "/notices" },
    },
    {
      eyebrow: "Flooring for Every Sport",
      title: "종목에 맞는\n바닥은 따로 있습니다",
      description: "사용할 종목과 실내외 환경에 맞춰 바닥재를 안내해 드립니다.",
      image: "/images/site/hero-track.webp",
      primary: { label: "제품 살펴보기", href: "/products" },
      secondary: { label: "시공 문의", href: "/contact" },
    },
  ];

  const stats = [
    { value: "1997", label: "설립", description: "1997년부터 체육시설 바닥재를\n시공해 왔습니다." },
    { value: `${projects.length.toLocaleString("ko-KR")}건`, label: "공개 시공실적", description: "학교와 지자체, 기업 현장의 실적을\n공개하고 있습니다." },
    { value: `${products.length}종`, label: "종목별 바닥재", description: "테니스장부터 육상트랙, 실내체육관까지 다룹니다." },
    { value: `${courts.length}곳`, label: "운영 테니스장", description: "하드코트와 인조잔디 코트를 갖춘\n테니스장을 운영합니다." },
  ];

  return (
    <>
      <OrganizationJsonLd />
      <Hero heading={`${SITE.name}, 체육시설 바닥재 시공과 테니스장 운영`} slides={slides} />

      <section className="py-20 md:py-28">
        <Container>
          <SectionHead
            eyebrow="Solutions & Lineup"
            title="종목별 바닥재 라인업"
            description={"테니스장, 육상트랙, 인조잔디부터 실내체육관까지.\n사용할 종목과 환경에 맞는 바닥재를 고르세요."}
          />
          <SolutionCards />
        </Container>
      </section>

      <section className="bg-navy-deep py-20 text-white md:py-28">
        <Container>
          <SectionHead dark eyebrow="Why Chun-ki" title="숫자로 보는 천기산업개발" description="코트를 시공하고, 직접 운영하며 쌓아 온 기록입니다." />
          <ul className="grid gap-px border border-court-light/20 bg-court-light/20 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label} className="bg-navy-deep p-7 md:p-9">
                <p className="text-4xl font-bold tracking-tight text-court-light tabular-nums md:text-5xl">{s.value}</p>
                <p className="mt-4 text-base font-semibold md:text-lg">{s.label}</p>
                <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-white/70">{s.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {tabs[0].items.length > 0 && (
        <section className="py-20 md:py-28">
          <Container>
            <SectionHead eyebrow="Featured Projects" title="현장이 보여주는 실적" description="전국 학교와 지자체, 기업의 체육시설 현장입니다." />
            <ProjectShowcase tabs={tabs} />
          </Container>
        </section>
      )}

      {notices.length > 0 && (
        <section className="py-20 md:py-28">
          <Container>
            <SectionHead
              eyebrow="Notice"
              title="공지사항"
              action={<Link href="/notices" className="inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4 hover:text-navy">전체 보기</Link>}
            />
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

      <section className="bg-mist py-20 md:py-28">
        <Container>
          <SectionHead eyebrow="Process" title="시공은 이렇게 진행됩니다" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="border border-line bg-white p-6 transition-colors hover:border-court">
                <p className="text-[13px] font-bold tracking-wider text-court">STEP {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 flex flex-col justify-between gap-8 border-l-4 border-court-light bg-linear-to-r from-navy to-court px-6 py-10 text-white md:flex-row md:items-center md:px-12 md:py-14">
            <div>
              <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-[32px]">시공 상담, 지금 바로 문의하세요</h2>
              <p className="mt-3 leading-relaxed text-white/85 md:text-lg">시설 종류와 위치, 대략의 면적을 알려주시면 상담이 빨라집니다.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={`tel:${SITE.tel}`} className="inline-flex min-h-11 items-center text-2xl font-bold hover:underline">{SITE.tel}</a>
              <ButtonLink href="/contact" variant="white">문의하기</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {courts.length > 0 && (
        <section className="border-b border-white/10 bg-navy py-20 text-white md:py-28">
          <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-court-light uppercase md:text-[13px]">Tennis Courts</p>
              <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight md:text-[42px]">직접 운영하는<br />테니스장 {courts.length}곳</h2>
              <p className="mt-5 leading-relaxed text-white/75 md:text-lg">예약 방법과 주차 여부는<br />테니스장 안내에서 확인할 수 있습니다.</p>
              <ButtonLink href="/courts" variant="white" className="mt-8">테니스장 안내</ButtonLink>
            </div>
            <CourtList courts={courts} />
          </Container>
        </section>
      )}
    </>
  );
}
