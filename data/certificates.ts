/** 면허·인증 페이지 초기 데이터. DB가 없을 때 화면에 쓰고, npm run db:seed로 DB에 넣는다. 이후에는 관리자 화면에서 고친다. */

export const licensesSeed = [
  { name: "토공사업", registeredOn: "1998.02.06", number: "서초-98-02-08", issuer: "", sortOrder: 1 },
  { name: "도장·습식·방수·석공사업", registeredOn: "1998.02.06", number: "서초-98-05-05", issuer: "경기도 광명시장", sortOrder: 2 },
  { name: "실내건축공사업", registeredOn: "2000.07.20", number: "서초-00-01-46", issuer: "", sortOrder: 3 },
];

const portrait = { width: 567, height: 735 };
const image = (file: string) => `/images/certificates/${file}.webp`;

type Doc = { image: string; width: number; height: number; title: string; holder: string; issuer?: string; subject: string; number?: string; period?: string };

const groups: { group: string; docs: Doc[] }[] = [
  {
    group: "건설업 등록",
    docs: [
      { image: image("construction-registration"), width: 979, height: 1219, title: "건설업등록증", holder: "천기산업개발(주)", issuer: "경기도 광명시장", subject: "도장·습식·방수·석공사업 (주력분야: 도장공사)", number: "서초-98-05-05", period: "등록일 1998.02.06" },
      { image: image("construction-handbook"), width: 610, height: 822, title: "전문건설업 등록수첩", holder: "천기산업개발(주)", issuer: "광명시장", subject: "도장·습식·방수·석공사업 (주력분야: 도장공사)", number: "서초-98-05-05", period: "등록일 1998.02.06" },
    ],
  },
  {
    group: "특허",
    docs: [
      { image: image("patent-10-1707099"), width: 981, height: 1250, title: "특허증", holder: "", issuer: "지식재산처", subject: "체육시설용 아크릴탄성바닥재와 그의 제조방법, 및 시공방법", number: "특허 제10-1707099호", period: "출원 2016.07.27 · 등록 2017.02.09" },
    ],
  },
  {
    group: "테니스 코트",
    docs: [
      { image: image("kta-decoturf-2025"), width: 979, height: 1219, title: "제품 인증서", holder: "천기산업개발 주식회사", issuer: "대한테니스협회(KTA)", subject: "DecoTurf [A-1] 아크릴계 하드코트, 코트 속도 4등급(중간-빠름)", number: "제2025-TS-001호", period: "2025.02.27 ~ 2027.02.26" },
      { ...portrait, image: image("kta-recommendation"), title: "우수업체 추천증", holder: "천기산업개발 주식회사", issuer: "대한테니스협회", subject: "테니스코트 표층재(데코탑)" },
      { ...portrait, image: image("itf-decoturf"), title: "코트 표면 등급 인증서", holder: "California Products - Deco Surfacing Systems (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoTurf, 카테고리 2(중간 속도)" },
      { ...portrait, image: image("itf-decocolor"), title: "코트 표면 등급 인증서", holder: "California Products - Deco Surfacing Systems (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoColor, 카테고리 1(느린 속도)" },
      { ...portrait, image: image("itf-d6"), title: "코트 표면 등급 인증서", holder: "Rephouse (M) Sdn Bhd (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoFlex Softcourt D6, 카테고리 1(느린 속도)" },
      { ...portrait, image: image("itf-d8"), title: "코트 표면 등급 인증서", holder: "Rephouse (M) Sdn Bhd (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoFlex Softcourt D8, 카테고리 1(느린 속도)" },
    ],
  },
  {
    group: "육상 트랙",
    docs: [
      { ...portrait, image: image("iaaf-t14"), title: "육상 트랙 제품 인증서", holder: "Rephouse (제조사)", issuer: "국제육상경기연맹(IAAF)", subject: "합성 표면재 DecoFlex T14, 14mm" },
      { ...portrait, image: image("iaaf-sw14"), title: "육상 트랙 제품 인증서", holder: "Rephouse (제조사)", issuer: "국제육상경기연맹(IAAF)", subject: "합성 표면재 DecoFlex SW14, 14mm" },
    ],
  },
  {
    group: "인조잔디",
    docs: [
      { image: image("saltex-installer"), width: 567, height: 408, title: "Saltex 공식 시공사 지정서", holder: "오성체육시설(OH SUNG Sports Construction CORP)", issuer: "Saltex Oy", subject: "Saltex 인조잔디 제품의 한국 시공" },
      { ...portrait, image: image("fifa-license"), title: "FIFA RECOMMENDED 인증서", holder: "Saltex Oy (제조사)", issuer: "국제축구연맹(FIFA)", subject: "핀란드 쿠오피오 시 경기장에 설치된 인조잔디 Greenie PE6008 EPDM" },
      { image: image("fifa-1star"), width: 567, height: 501, title: "FIFA RECOMMENDED 1 Star 시험 보고서", holder: "Saltex Oy (제조사)", subject: "인조잔디 Greenie" },
      { ...portrait, image: image("fifa-2star-xtm6007"), title: "FIFA 2 Star 등급 시험 보고서", holder: "Saltex Oy (제조사)", subject: "인조잔디 Greenie XTM6007" },
      { ...portrait, image: image("fifa-2star-xtm5507p"), title: "FIFA 2 Star 등급 시험 보고서", holder: "Saltex Oy (제조사)", subject: "인조잔디 Greenie XTM5507P" },
      { ...portrait, image: image("isa-report"), title: "인조잔디 연구 보고서", holder: "Saltex Oy (제조사)", issuer: "ISA Sport", subject: "인조잔디 Greenie" },
    ],
  },
  {
    group: "시험성적서",
    docs: [
      { image: image("kcl-decoturf-2020"), width: 627, height: 858, title: "유해물질 시험성적서", holder: "천기산업개발(주)", issuer: "한국건설생활환경시험연구원(KCL)", subject: "테니스장 바닥재 DecoTurf", number: "CT20-058965K", period: "2020.06.02 발행" },
      { image: image("ktr-decoturf-2024"), width: 648, height: 888, title: "준불연 재료 시험성적서", holder: "천기산업개발(주)", issuer: "한국화학융합시험연구원(KTR)", subject: "DecoTurf, 내부마감재", number: "THF-2024-000465", period: "2024.07.25 발급 (3년간 유효)" },
    ],
  },
];

export const certificatesSeed = groups
  .flatMap(({ group, docs }) => docs.map((doc) => ({ groupName: group, ...doc })))
  .map(({ groupName, image, width, height, title, holder, issuer, subject, number, period }, i) => ({
    groupName, title, subject, holder, issuer: issuer ?? "", number: number ?? "", period: period ?? "", image, width, height, sortOrder: i + 1,
  }));
