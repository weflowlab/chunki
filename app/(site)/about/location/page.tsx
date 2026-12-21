import type { Metadata } from "next";
import { ButtonLink, buttonClass, Container, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "오시는길",
  description: `천기산업개발 사무실 주소와 연락처입니다. ${SITE.address}, 전화 ${SITE.tel}`,
  alternates: { canonical: "/about/location" },
};

/** 지도 검색은 건물까지의 도로명주소로 한다(호수가 있으면 검색이 안 될 수 있음). */
const query = encodeURIComponent(SITE.address.split(",")[0]);

export default function LocationPage() {
  return (
    <>
      <PageHero title="오시는길" image="/images/site/stadium-top.webp" />
      <section className="py-20 md:py-32">
        <Container>
          <h2 className="text-[15px] font-semibold text-muted">주소</h2>
          <address className="mt-3 max-w-4xl text-3xl leading-snug font-bold tracking-tight not-italic md:text-5xl md:leading-snug">{SITE.address}</address>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`https://map.naver.com/p/search/${query}`} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>네이버지도에서 보기<span className="sr-only"> (새 창)</span></a>
            <a href={`https://map.kakao.com/link/search/${query}`} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>카카오맵에서 보기<span className="sr-only"> (새 창)</span></a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>구글지도에서 보기<span className="sr-only"> (새 창)</span></a>
          </div>

          {/* 구글 지도 퍼가기 주소는 API 키 없이 쓸 수 있다. */}
          <div className="mt-12 h-[360px] border border-line bg-mist md:mt-16 md:h-[480px]">
            <iframe
              src={`https://www.google.com/maps?q=${query}&hl=ko&z=17&output=embed`}
              title={`${SITE.name} 위치 지도 (${SITE.address})`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <dl className="mt-16 grid gap-x-10 border-t border-ink md:mt-24 md:grid-cols-2">
            <div className="border-b border-line py-7">
              <dt className="text-[15px] font-semibold text-muted">전화</dt>
              <dd className="mt-1"><a href={`tel:${SITE.tel}`} className="inline-flex min-h-11 items-center text-2xl font-bold hover:text-court md:text-3xl">{SITE.tel}</a></dd>
            </div>
            <div className="border-b border-line py-7">
              <dt className="text-[15px] font-semibold text-muted">이메일</dt>
              <dd className="mt-1"><a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center text-2xl font-bold hover:text-court md:text-3xl">{SITE.email}</a></dd>
            </div>
          </dl>

          <div className="mt-14 flex flex-col justify-between gap-8 border-l-4 border-court-light bg-linear-to-r from-navy to-court px-6 py-10 text-white md:flex-row md:items-center md:px-12 md:py-14">
            <div>
              <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-[32px]">방문 상담을 원하시나요?</h2>
              <p className="mt-3 leading-relaxed text-white/85 md:text-lg">방문 일정을 남겨 주시면 확인 후 연락드립니다.</p>
            </div>
            <ButtonLink href="/contact" variant="white" className="shrink-0 self-start md:self-auto">방문 일정 문의하기</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
