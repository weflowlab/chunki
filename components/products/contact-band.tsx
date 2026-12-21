import { CtaBanner } from "@/components/cta-banner";
import { Container } from "@/components/ui";

/** 제품소개·제품 상세·시공실적 페이지 하단 문의 배너 */
export function ContactBand({ title, description, category }: { title: string; description: string; category?: string }) {
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        <CtaBanner title={title} description={description} href={category ? `/contact?category=${encodeURIComponent(category)}` : "/contact"} />
      </Container>
    </section>
  );
}
