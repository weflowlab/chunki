import type { Metadata } from "next";
import { CertificateList } from "@/components/about/certificate-list";
import { Container, PageHero, SectionTitle } from "@/components/ui";
import { getCertificatePage } from "@/lib/data";

export const metadata: Metadata = {
  title: "면허·인증",
  description: "천기산업개발의 공사업 면허와 시공 제품 관련 인증·시험 자료입니다.",
  alternates: { canonical: "/about/certificates" },
};

export default async function CertificatesPage() {
  const { licenses, groups } = await getCertificatePage();
  const showIssuer = licenses.some((l) => l.issuer);
  return (
    <>
      <PageHero title="면허·인증" description="공사업 면허와 시공 제품의 인증·시험 자료입니다." image="/images/site/certificates-hero.webp" />

      {licenses.length > 0 && (
        <section className="py-20 md:py-28">
          <Container>
            <SectionTitle title="공사업 면허" />
            <table className="mt-10 w-full border-t border-ink text-left">
              <thead>
                <tr className="border-b border-line text-[15px] text-muted">
                  <th scope="col" className="py-4 pr-3 font-semibold">업종</th>
                  <th scope="col" className="py-4 pr-3 font-semibold">등록일</th>
                  <th scope="col" className={`py-4 font-semibold ${showIssuer ? "pr-3" : ""}`}>등록번호</th>
                  {showIssuer && <th scope="col" className="py-4 font-semibold">발급기관</th>}
                </tr>
              </thead>
              <tbody>
                {licenses.map((l) => (
                  <tr key={l.id} className="border-b border-line text-[15px] md:text-lg">
                    <th scope="row" className="py-5 pr-3 font-bold md:text-2xl">{l.name}</th>
                    <td className="py-5 pr-3">{l.registeredOn}</td>
                    <td className={`py-5 ${showIssuer ? "pr-3" : ""}`}>{l.number}</td>
                    {showIssuer && <td className="py-5">{l.issuer}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionTitle
            title="인증·시험 자료"
            description={"국제테니스연맹(ITF), 국제육상경기연맹(IAAF), 국제축구연맹(FIFA) 등\n공신력 있는 기관의 인증을 받은 제품으로 시공합니다."}
          />
          <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
            {groups.map((group) => (
              <div key={group.title} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-20">
                <h3 className="text-2xl font-bold md:text-3xl lg:sticky lg:top-32 lg:self-start">{group.title}</h3>
                <CertificateList docs={group.docs} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
