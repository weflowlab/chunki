import type { Product } from "@/lib/product-types";

const projectImage = (file: string) => `/images/projects/${file}.webp`;
const productImage = (path: string) => `/images/products/${path}.webp`;

/** DecoTurf와 DecoSports가 함께 쓰는 색상표 */
const DECO_COLORS: Product["colors"] = [
  { name: "Spring Green", hex: "#55922d" },
  { name: "Winter Green", hex: "#408332" },
  { name: "Forest Green", hex: "#41682e" },
  { name: "Summer Red", hex: "#902d1f" },
  { name: "America's Red Clay", hex: "#d56921" },
  { name: "Adobe Tan", hex: "#c19b4e" },
  { name: "Stone Gray", hex: "#c0c0c0" },
  { name: "Royale Blue", hex: "#1b1e9f" },
  { name: "Tour Purple", hex: "#514982" },
];

const PRIME_COAT = {
  name: "프라임 코트 (Acrylic Resurfacer)",
  description: "기층면의 공극과 흠집을 보정하는 층입니다.\n규사와 광물질로 강화한 아크릴 라텍스 바인더를 사용합니다.",
};
const FINISH_COAT = {
  name: "마감층 (DecoBase I)",
  description: "광물질과 규사를 함유한 아크릴 라텍스층으로, 볼 스피드 등을 조정합니다.",
};
const COLOR_COAT = {
  name: "컬러층 (DecoColor)",
  description: "기후 변화와 자외선에 강한 DecoColor로 색상을 내고 내구성을 높입니다.",
};
const LINE_MARKING = { name: "라인 마킹 (White line paint)", description: "백색 아크릴 라텍스 페인트로 경기 라인을 긋습니다." };

export const products: Product[] = [
  {
    slug: "tennis-court",
    name: "테니스장",
    brand: "DecoTurf",
    summary: "US오픈 코트로 사용된 바 있는 아크릴 하드코트 바닥재입니다.",
    description: [
      "DecoTurf는 테니스 전용 바닥재를 전문으로 생산해 온 California Products의 아크릴 하드코트입니다. US오픈과 캐나다오픈 등 국제 대회 코트로 사용된 바 있습니다.",
      "아크릴 라텍스와 천연고무 혼합물로 이루어져 유지관리 부담이 적습니다.\n적당한 탄성과 볼 스피드로 쾌적한 경기를 돕습니다.",
    ],
    image: { src: projectImage("455_1"), alt: "관람석으로 둘러싸인 구미 금오테니스장의 파란색 하드코트" },
    gallery: [
      { src: projectImage("416_1"), alt: "김천실내테니스장에 나란히 놓인 파란색 코트" },
      { src: projectImage("470_1"), alt: "산을 배경으로 한 포천테니스장의 보라색 코트" },
      { src: projectImage("403_1"), alt: "충주시 탄금대 테니스장의 파란색 코트와 네트" },
      { src: projectImage("485_2"), alt: "인천 열우물테니스경기장의 파란색 코트와 심판대" },
    ],
    layers: [
      PRIME_COAT,
      { name: "하부 탄성층 (DecoTurf II)", description: "굵은 고무 입자를 함유한 아크릴 라텍스층입니다." },
      { name: "상부 탄성층 (DecoBase II)", description: "고운 고무 입자를 함유한 아크릴 라텍스층입니다." },
      FINISH_COAT,
      COLOR_COAT,
      LINE_MARKING,
    ],
    layerImage: { src: productImage("tennis-court/section"), alt: "프라임 코트부터 라인 마킹까지 여섯 층으로 쌓은 DecoTurf 단면도", width: 282, height: 266 },
    features: [
      "표층을 논슬립 처리해 볼 바운드가 안정적이고 미끄러짐을 줄입니다.",
      "무광 표면이라 빛 반사로 인한 방해가 적습니다.",
      "굵은 고무 입자층과 고운 고무 입자층이 적절한 탄성을 유지합니다.",
      "아크릴 라텍스 표층이 볼 스피드와 바운드를 고르게 유지해 줍니다.",
      "기층의 미세한 굴곡을 메우는 층이 있어 기층과의 접착성을 높입니다.",
      "아크릴 표층재로 내구성과 내마모성이 높습니다.",
      "시공 후 유지관리가 간단한 전천후 코트입니다.",
      "통기성이 있어 블리스터링(부풀어 오름)이 생길 가능성이 적습니다.",
      "손상된 부위는 부분 보수가 쉽습니다.",
      "다양한 색상으로 조절할 수 있습니다.",
    ],
    specs: [
      {
        title: "국내 적용 사례",
        rows: [
          ["제87회 전국체전", "김천, 20면"],
          ["제86회 전국체전", "울산, 8면"],
          ["제84회 전국체전", "전주, 4면"],
          ["제83회 전국체전", "서귀포, 12면"],
          ["제82회 전국체전", "천안, 12면"],
          ["제80회 전국체전", "인천, 10면"],
          ["장충테니스코트", "9면"],
          ["창원종합테니스장", "9면"],
          ["광주월드컵경기장", "8면"],
          ["건국대학교", "10면"],
          ["명지대학교", "6면"],
          ["전주 완산 생활체육공원", "6면"],
        ],
      },
    ],
    colors: DECO_COLORS,
    projectCategory: "테니스장",
  },
  {
    slug: "multi-purpose",
    name: "다목적구장 바닥재",
    brand: "DecoSports",
    summary: "농구장과 다목적구장에 쓰는 아크릴 바닥재입니다.",
    description: [
      "DecoSports는 농구장과 다목적구장 전용 아크릴 라텍스 바닥재입니다.",
      "유지관리 부담이 적고 미끄러짐과 빛 반사를 줄여 쾌적한 경기를 돕습니다.",
    ],
    image: { src: projectImage("454_1"), alt: "구미 시민운동장 다목적구장의 녹색 아크릴 바닥과 농구 라인" },
    gallery: [
      { src: projectImage("456_1"), alt: "세종시 수질보건센터의 농구 골대와 아크릴 바닥" },
      { src: projectImage("294_2"), alt: "경주 마우나오션 다목적구장 전경" },
      { src: projectImage("283_1"), alt: "속초시 농구장의 녹색 바닥" },
    ],
    layers: [PRIME_COAT, FINISH_COAT, COLOR_COAT, LINE_MARKING],
    layerImage: { src: productImage("multi-purpose/section"), alt: "프라임 코트, 마감층, 컬러층, 라인 마킹으로 이루어진 DecoSports 단면도", width: 282, height: 268 },
    features: [
      "다목적구장 전용 바닥재로 내구성과 내마모성이 높습니다.",
      "표층을 논슬립 처리해 미끄러짐이 적습니다.",
      "수용성 자재로 물에 강하고 블리스터링(부풀어 오름)이 적습니다.",
      "빛 반사가 적어 경기에 집중하기 좋습니다.",
      "손상된 부위는 부분 보수가 쉽습니다.",
      "시공 후 유지관리가 간단한 전천후 바닥재입니다.",
    ],
    specs: [],
    colors: DECO_COLORS,
    projectCategory: "다목적구장바닥재",
  },
  {
    slug: "elastic-flooring",
    name: "다용도 탄성바닥재",
    brand: "DecoFlex D6/D8",
    summary: "테니스, 농구, 배드민턴 등 여러 구기 종목에 쓰는 탄성 고무 바닥재입니다.",
    description: [
      "DecoFlex는 스포츠 바닥재 제조사 Rephouse가 1985년부터 연구·개발해 온 복합탄성 표층재입니다. 육상트랙을 비롯해 농구장, 배구장, 배드민턴장 등 경기장 특성에 맞는 제품이 있습니다.",
      "흑색 고무칩 패드 위에 합성 EPDM 고무 패드를 얹은 구조입니다.\n고무칩 탄성층의 적절한 탄력이 피로를 덜어 주고, 기층에서 올라오는 블리스터링을 줄여 줍니다.",
    ],
    image: { src: productImage("elastic-flooring/court-aerial"), alt: "나무 그늘이 드리운 파란색 야외 농구 코트를 위에서 내려다본 모습" },
    gallery: [
      { src: projectImage("338_1"), alt: "DecoFlex로 시공한 삼광초등학교 운동장의 녹색 농구 코트" },
      { src: projectImage("338_2"), alt: "삼광초등학교 농구 코트를 골대 앞에서 본 모습" },
      { src: productImage("elastic-flooring/myongji"), alt: "명지대학교 농구장의 녹색과 붉은색 탄성바닥" },
    ],
    layers: [
      { name: "흑색 고무칩 패드 4~8mm", description: "충격을 흡수하는 하부층(Black Rubber Base Mat)입니다." },
      { name: "합성 EPDM 패드 3~4mm", description: "색상을 내는 표층(Synthetic EPDM rubber top layer)입니다." },
    ],
    layerImage: { src: productImage("elastic-flooring/section"), alt: "바탕면 위에 4mm 흑색 고무 매트와 4mm EPDM 매트를 접착한 DecoFlex D8 단면도", width: 302, height: 208 },
    features: [
      "테니스, 농구, 배드민턴 등 각종 구기장 바닥재로 사용할 수 있습니다.",
      "내구성과 내마모성이 높습니다.",
      "공장에서 성형하는 제품이라 표준 조건에서 고른 탄력으로 제조됩니다.",
      "시공이 간편해 공사 기간이 짧습니다.",
      "빛 반사가 적어 눈이 덜 피로합니다.",
      "습기에 강해 부식 우려가 적습니다.",
      "표층을 논슬립 처리해 미끄러짐을 줄입니다.",
      "손상된 부위는 부분 보수가 쉽습니다.",
    ],
    specs: [],
    colors: [
      ["Signal Green", "signal-green"], ["Green", "green"], ["Yellow", "yellow"], ["Lemon Yellow", "lemon-yellow"],
      ["Grey", "grey"], ["Pearl", "pearl"], ["Eggshell", "eggshell"], ["Purple", "purple"], ["Blue", "blue"],
      ["Brown", "brown"], ["Blue Grey", "blue-grey"], ["Capri Blue", "capri-blue"], ["Red", "red"],
    ].map(([name, file]) => ({ name, image: productImage(`elastic-flooring/color-${file}`) })),
    projectCategory: "다용도탄성바닥재",
  },
  {
    slug: "inline-skate",
    name: "인라인스케이트장",
    brand: "Street-Ice",
    summary: "인라인하키와 인라인스케이트 전용 아크릴 바닥재입니다.",
    description: [
      "Street-Ice는 움직임이 격렬한 인라인하키와 인라인스케이트 전용 아크릴 라텍스 바닥재입니다.",
      "유지관리 부담이 적고 미끄러짐과 빛 반사를 줄여 쾌적한 주행을 돕습니다.",
    ],
    image: { src: productImage("inline-skate/race-line"), alt: "흰 라인이 그어진 회색 트랙을 달리는 인라인스케이트 선수들" },
    gallery: [
      { src: productImage("inline-skate/sanae"), alt: "사내초등학교 인라인경기장의 붉은 트랙과 하늘색 안쪽 바닥" },
      { src: projectImage("398_1"), alt: "서산하수처리장 인라인스케이트장의 붉은 트랙과 녹색 안쪽 바닥" },
      { src: projectImage("322_1"), alt: "의정부 중랑천 인라인스케이트장 전경" },
      { src: projectImage("320_1"), alt: "위에서 내려다본 광주 수완택지 인라인스케이트장" },
    ],
    layers: [
      PRIME_COAT,
      { name: "표층 (Ice Surfacer)", description: "기후 변화와 자외선에 강한 아크릴 라텍스 마감 표층재로, 색상을 내고 내구성을 높입니다." },
      LINE_MARKING,
    ],
    layerImage: { src: productImage("inline-skate/section"), alt: "프라임 코트, 표층, 라인 마킹으로 이루어진 Street-Ice 단면도", width: 281, height: 267 },
    features: [
      "인라인스케이트 전용 바닥재로 내구성과 내마모성이 높습니다.",
      "표층을 논슬립 처리해 미끄러짐이 적습니다.",
      "수용성 자재로 물에 강하고 블리스터링(부풀어 오름)이 적습니다.",
      "빛 반사가 적어 경기에 집중하기 좋습니다.",
      "손상된 부위는 부분 보수가 쉽습니다.",
      "시공 후 유지관리가 간단합니다.",
    ],
    specs: [],
    colors: [
      { name: "Sharkskin Gray", hex: "#999999" },
      { name: "Ice Blue", hex: "#72aee9" },
      { name: "Summer Red", hex: "#983404" },
      { name: "Winter Green", hex: "#006600" },
    ],
    projectCategory: "인라인스케이트장",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
