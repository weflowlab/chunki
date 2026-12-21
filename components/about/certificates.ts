export type CertificateDoc = {
  file: string;
  width: number;
  height: number;
  title: string;
  /** 문서에 적힌 명의(대상 회사) */
  holder: string;
  issuer?: string;
  subject: string;
};

const portrait = { width: 567, height: 735 };

export const CERTIFICATE_GROUPS: { title: string; docs: CertificateDoc[] }[] = [
  {
    title: "테니스 코트",
    docs: [
      { ...portrait, file: "kta-recommendation", title: "우수업체 추천증", holder: "천기산업개발 주식회사", issuer: "대한테니스협회", subject: "테니스코트 표층재(데코탑)" },
      { ...portrait, file: "itf-decoturf", title: "코트 표면 등급 인증서", holder: "California Products - Deco Surfacing Systems (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoTurf, 카테고리 2(중간 속도)" },
      { ...portrait, file: "itf-decocolor", title: "코트 표면 등급 인증서", holder: "California Products - Deco Surfacing Systems (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoColor, 카테고리 1(느린 속도)" },
      { ...portrait, file: "itf-d6", title: "코트 표면 등급 인증서", holder: "Rephouse (M) Sdn Bhd (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoFlex Softcourt D6, 카테고리 1(느린 속도)" },
      { ...portrait, file: "itf-d8", title: "코트 표면 등급 인증서", holder: "Rephouse (M) Sdn Bhd (제조사)", issuer: "국제테니스연맹(ITF)", subject: "DecoFlex Softcourt D8, 카테고리 1(느린 속도)" },
    ],
  },
  {
    title: "육상 트랙",
    docs: [
      { ...portrait, file: "iaaf-t14", title: "육상 트랙 제품 인증서", holder: "Rephouse (제조사)", issuer: "국제육상경기연맹(IAAF)", subject: "합성 표면재 DecoFlex T14, 14mm" },
      { ...portrait, file: "iaaf-sw14", title: "육상 트랙 제품 인증서", holder: "Rephouse (제조사)", issuer: "국제육상경기연맹(IAAF)", subject: "합성 표면재 DecoFlex SW14, 14mm" },
    ],
  },
  {
    title: "인조잔디",
    docs: [
      { file: "saltex-installer", width: 567, height: 408, title: "Saltex 공식 시공사 지정서", holder: "오성체육시설(OH SUNG Sports Construction CORP)", issuer: "Saltex Oy", subject: "Saltex 인조잔디 제품의 한국 시공" },
      { ...portrait, file: "fifa-license", title: "FIFA RECOMMENDED 인증서", holder: "Saltex Oy (제조사)", issuer: "국제축구연맹(FIFA)", subject: "핀란드 쿠오피오 시 경기장에 설치된 인조잔디 Greenie PE6008 EPDM" },
      { file: "fifa-1star", width: 567, height: 501, title: "FIFA RECOMMENDED 1 Star 시험 보고서", holder: "Saltex Oy (제조사)", subject: "인조잔디 Greenie" },
      { ...portrait, file: "fifa-2star-xtm6007", title: "FIFA 2 Star 등급 시험 보고서", holder: "Saltex Oy (제조사)", subject: "인조잔디 Greenie XTM6007" },
      { ...portrait, file: "fifa-2star-xtm5507p", title: "FIFA 2 Star 등급 시험 보고서", holder: "Saltex Oy (제조사)", subject: "인조잔디 Greenie XTM5507P" },
      { ...portrait, file: "isa-report", title: "인조잔디 연구 보고서", holder: "Saltex Oy (제조사)", issuer: "ISA Sport", subject: "인조잔디 Greenie" },
    ],
  },
];
