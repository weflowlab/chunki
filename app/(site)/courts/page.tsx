import type { Metadata } from "next";
import { CourtDirectory } from "@/components/courts/court-directory";
import { CourtFocus } from "@/components/courts/court-focus";
import { buttonClass, Container, PageHero, SectionTitle } from "@/components/ui";
import { getCourts } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "테니스장 운영",
  description: "천기산업개발이 운영하는 테니스장의 코트 종류, 운영시간, 예약 방법, 주차, 문의 전화를 안내합니다.",
  alternates: { canonical: "/courts" },
};

export default async function CourtsPage() {
  const courts = await getCourts();
  return (
    <>
      <PageHero title="테니스장 운영" description={`천기산업개발이 운영하는 테니스장 ${courts.length}곳입니다. 예약 방법은 구장마다 다릅니다.`} image="/images/site/net.webp" />
      <Container className="py-16 md:py-24">
        <SectionTitle title="구장별 이용 안내" description="예약 가능 여부와 이용 요금은 각 구장에 전화로 확인해 주세요." />
        <div className="mt-10 md:mt-14">
          <CourtDirectory courts={courts} />
          <CourtFocus />
        </div>
      </Container>
      <section className="bg-mist">
        <Container className="flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-20">
          <SectionTitle title="인하대학교 테니스장 인스타그램" description="코트 소식을 인스타그램에서도 확인할 수 있습니다." />
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "shrink-0")}>
            인스타그램 보기<span className="sr-only"> (새 창)</span>
          </a>
        </Container>
      </section>
    </>
  );
}
