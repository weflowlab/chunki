import type { Metadata } from "next";
import { ContactBand } from "@/components/products/contact-band";
import { ProductLineup } from "@/components/products/product-lineup";
import { Container, PageHero } from "@/components/ui";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "제품소개",
  description: "테니스장, 인조잔디, 육상경기장, 다목적구장, 인라인스케이트장, 실내체육관까지 천기산업개발이 시공하는 체육시설 바닥재를 용도별로 소개합니다.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero title="제품소개" description={"시설 용도를 고르면 바닥재의 구성과 특성,\n시공한 현장을 볼 수 있습니다."} image="/images/site/gymnasium.webp" />
      <Container className="py-14 md:py-24">
        <h2 className="sr-only">용도별 제품</h2>
        <ProductLineup items={products.map(({ slug, name, brand, summary, image }) => ({ slug, name, brand, summary, image }))} />
      </Container>
      <ContactBand title="어떤 바닥재가 맞을지 고민되시나요?" description="시설 용도와 면적, 실내외 여부를 알려주시면 알맞은 제품을 안내해 드립니다." />
    </>
  );
}
