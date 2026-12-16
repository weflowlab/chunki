export type ProductSpecTable = { title: string; rows: [label: string, value: string][] };

export type Product = {
  slug: string;
  /** 용도명. 예: 테니스장 */
  name: string;
  /** 제품 브랜드. 예: DecoTurf */
  brand: string;
  /** 목록용 한 문장 */
  summary: string;
  description: string[];
  /** 대표 사진(/images/...)과 설명 */
  image: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  /** 바닥재 단면 구성 (아래층부터) */
  layers: { name: string; description: string }[];
  layerImage?: { src: string; alt: string; width: number; height: number };
  features: string[];
  specs: ProductSpecTable[];
  colors: { name: string; hex?: string; image?: string }[];
  /** 관련 시공실적을 찾을 data/projects.json의 category */
  projectCategory?: string;
};
