import { SITE } from "@/lib/site";

/** 검색엔진용 회사 정보. 메인 페이지에서 한 번만 사용한다. */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: new URL("/logo.svg", SITE.url).href,
    description: SITE.description,
    telephone: SITE.tel,
    email: SITE.email,
    address: { "@type": "PostalAddress", streetAddress: SITE.address, addressCountry: "KR" },
    sameAs: [SITE.instagram],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
