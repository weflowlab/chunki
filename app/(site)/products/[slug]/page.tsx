import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ColorChart } from "@/components/products/color-chart";
import { ContactBand } from "@/components/products/contact-band";
import { FeatureSlider } from "@/components/products/feature-slider";
import { PhotoGrid } from "@/components/projects/photo-grid";
import { ProjectTable } from "@/components/projects/project-table";
import { toProjectItem } from "@/components/projects/types";
import { ButtonLink, Container, SectionTitle } from "@/components/ui";
import { getProduct, products } from "@/data/products";
import { getProjects } from "@/lib/data";

/** 모든 제품은 빌드 때 정적으로 만들어진다. 로딩 화면 없이 이동하고, 없는 주소는 404로 응답하기 위해 스트리밍하지 않는다. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/** 단면도 그림에 층 번호가 찍혀 있어 설명에도 같은 번호가 필요한 제품 */
const NUMBERED_LAYERS = new Set(["tennis-court", "multi-purpose", "inline-skate"]);

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return { title: "제품을 찾을 수 없습니다" };
  return {
    title: `${product.name} ${product.brand}`,
    description: product.summary.replace(/\n/g, " "),
    alternates: { canonical: `/products/${product.slug}` },
  };
}

/** 카드 개수가 4개보다 적으면 데스크톱에서 그 개수만큼 나눠 가로를 꽉 채운다. */
const SPEC_COLS: Record<number, string> = { 1: "sm:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = product.projectCategory
    ? (await getProjects()).filter((p) => p.category === product.projectCategory).map(toProjectItem)
    : [];
  const photos = related.filter((p) => p.images).slice(0, 6);
  const rows = photos.length < 3 ? related.filter((p) => !p.images).slice(0, 6) : [];
  const numbered = NUMBERED_LAYERS.has(product.slug);

  return (
    <>
      <section className="relative flex min-h-[480px] items-end overflow-hidden bg-navy-deep text-white md:min-h-[600px]">
        <Image src={product.image.src} alt={product.image.alt} fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-navy-deep/90 via-navy-deep/60 to-navy-deep/15" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-navy-deep/70 to-transparent" />
        <Container className="relative pt-32 pb-12 md:pb-16">
          <p className="text-lg font-semibold text-court-light">{product.brand}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">{product.name}</h1>
          <p className="mt-5 max-w-lg leading-relaxed whitespace-pre-line text-white/85 md:text-lg">{product.summary}</p>
          <ButtonLink variant="white" className="mt-8" href={`/contact?category=${encodeURIComponent(product.name)}`}>이 제품 문의하기</ButtonLink>
        </Container>
      </section>

      <Container className="space-y-20 py-16 md:space-y-28 md:py-24">
        {product.description.length > 0 && (
          <section className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <SectionTitle title="제품 소개" />
            <div className="max-w-3xl space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
              {product.description.map((text) => <p key={text} className="whitespace-pre-line">{text}</p>)}
            </div>
          </section>
        )}

        {product.gallery.length > 0 && (
          <ul aria-label="제품 사진" className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
            {product.gallery.map((g) => (
              <li key={g.src}>
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image src={g.src} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{g.alt}</p>
              </li>
            ))}
          </ul>
        )}

        {product.layers.length > 0 && (
          <section className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <SectionTitle title="단면 구성" description="바닥에 가까운 층부터 차례로 설명합니다." />
              {product.layerImage && (
                <Image {...product.layerImage} alt={product.layerImage.alt} className="mt-8 h-auto max-w-full" />
              )}
            </div>
            {/* 왼쪽(제목+단면 그림)이 더 길면 행을 늘려 높이를 맞춘다. */}
            <ol className="border-t-2 border-ink lg:flex lg:flex-col">
              {product.layers.map((l, i) => (
                <li key={l.name} className="grid gap-x-6 gap-y-1.5 border-b border-line py-5 md:grid-cols-[2fr_3fr] md:py-6 lg:flex-1 lg:content-center">
                  <p className="text-lg leading-snug font-bold">{numbered && `${i + 1}. `}{l.name}</p>
                  <p className="leading-relaxed whitespace-pre-line text-muted">{l.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {product.features.length > 0 && <FeatureSlider title="특성" features={product.features} />}

        {product.specs.length > 0 && (
          <section>
            <SectionTitle title={product.specs.length === 1 ? product.specs[0].title : "규격"} />
            {product.specs.length === 1 ? (
              // 항목이 하나뿐인 표는 칸에 비해 글자가 적어 카드로 나열한다.
              // 카드마다 테두리를 그리고 겹치는 선은 -1px로 포갠다. 빈 칸에는 아무것도 그리지 않는다.
              <dl className={`mt-8 grid pt-px pl-px sm:grid-cols-2 ${SPEC_COLS[Math.min(product.specs[0].rows.length, 4)]}`}>
                {product.specs[0].rows.map(([label, value]) => (
                  <div key={label} className="-mt-px -ml-px border border-line bg-white p-6">
                    <dt className="text-lg font-bold tracking-tight text-navy">{label}</dt>
                    <dd className="mt-1.5 text-[15px] text-muted">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
            <div className="mt-8 grid gap-x-12 gap-y-12 lg:grid-cols-2">
              {product.specs.map((s) => (
                <table key={s.title} className="w-full self-start border-t-2 border-ink text-left">
                  <caption className={product.specs.length === 1 ? "sr-only" : "pb-4 text-left text-xl font-bold"}>{s.title}</caption>
                  <tbody>
                    {s.rows.map(([label, value]) => (
                      <tr key={label} className="border-b border-line align-top">
                        <th scope="row" className="w-2/5 py-3.5 pr-4 font-medium text-muted">{label}</th>
                        <td className="py-3.5 font-semibold">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
            )}
          </section>
        )}

        {product.colors.length > 0 && (
          <section>
            <SectionTitle title="색상표" className="mb-8" />
            <ColorChart colors={product.colors} />
          </section>
        )}

        {related.length > 0 && (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SectionTitle title="시공실적" />
              <Link href={`/projects?category=${encodeURIComponent(product.projectCategory!)}`} className="inline-flex min-h-11 items-center font-semibold text-court underline underline-offset-4">
                {product.projectCategory} 실적 {related.length}건 보기
              </Link>
            </div>
            {photos.length > 0 && <div className="mt-8"><PhotoGrid projects={photos} /></div>}
            {rows.length > 0 && <ProjectTable rows={rows} />}
          </section>
        )}
      </Container>

      <nav aria-labelledby="other-products" className="border-t border-line">
        <Container className="py-14 md:py-20">
          <h2 id="other-products" className="text-2xl font-bold md:text-3xl">다른 제품</h2>
          <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
            {products.filter((p) => p.slug !== product.slug).map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/products/${p.slug}`} prefetch className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3 hover:text-court">
                  <span className="text-xl font-bold">{p.name}</span>
                  <span className="text-[15px] text-muted">{p.brand}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <ContactBand title={`${product.name} 시공을 준비 중이신가요?`} description="현장 위치와 면적, 공사 예정 시기를 알려주시면 검토 후 연락드리겠습니다." category={product.name} />
    </>
  );
}
