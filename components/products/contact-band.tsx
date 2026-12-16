import { ButtonLink, buttonClass, Container } from "@/components/ui";
import { SITE } from "@/lib/site";

export function ContactBand({ title, description, category }: { title: string; description: string; category?: string }) {
  return (
    <section className="bg-navy text-white">
      <Container className="flex flex-col gap-8 py-14 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-[40px]">{title}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/85 md:text-lg">{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink variant="white" href={category ? `/contact?category=${encodeURIComponent(category)}` : "/contact"}>문의하기</ButtonLink>
          <a href={`tel:${SITE.tel}`} className={buttonClass("ghost")}>전화 {SITE.tel}</a>
        </div>
      </Container>
    </section>
  );
}
