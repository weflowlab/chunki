export type Court = {
  id: number;
  name: string;
  surface: string;
  hours: string;
  booking: string;
  phone: string;
  parking: string;
  /** 첫 장이 대표 사진(메인 화면 미리보기) */
  images?: string[];
};

/** 고객 카카오톡 제공 내용 원문 기준. 관리자 페이지에서 관리하지 않으므로 변경 시 이 파일을 고친다. */
export const courts: Court[] = [
  { name: "인하대학교 테니스장", surface: "하드 5면 & 옴니 5면 / 총 9면", hours: "06시~01시 (연중무휴)", booking: "스매시 & 테니스타운 App", phone: "010-2630-9464", parking: "가능 (2시간 무료)", images: ["/images/courts/inha-1.webp", "/images/courts/inha-4.webp", "/images/courts/inha-3.webp", "/images/courts/inha-2.webp"] },
  { name: "중앙여자고등학교 테니스장", surface: "하드 3면", hours: "평일 19시~21시 / 주말 06시~22시", booking: "스매시", phone: "010-5488-9464", parking: "가능", images: ["/images/courts/joongang-1.webp", "/images/courts/joongang-2.webp"] },
  { name: "현저 테니스장", surface: "인조잔디 2면", hours: "06시~22시", booking: "서울공공예약", phone: "010-5488-9464", parking: "가능", images: ["/images/courts/hyeonjeo.webp"] },
  { name: "동부도로사업소 테니스장(서울)", surface: "인조잔디 2면", hours: "06시~22시", booking: "서울공공예약", phone: "010-5488-9464", parking: "불가", images: ["/images/courts/dongbu.webp"] },
  { name: "남부도로사업소 테니스장(서울)", surface: "인조잔디 2면", hours: "06시~22시", booking: "서울공공예약", phone: "010-5488-9464", parking: "불가", images: ["/images/courts/nambu.webp"] },
  { name: "가좌 테니스장", surface: "인조잔디 2면", hours: "06시~22시", booking: "서울공공예약", phone: "010-5488-9464", parking: "가능", images: ["/images/courts/gajwa.webp"] },
  { name: "홍은 테니스장", surface: "인조잔디 2면", hours: "11시~21시", booking: "전화", phone: "010-5488-9464", parking: "불가", images: ["/images/courts/hongeun.webp"] },
].map((c, i) => ({ id: i + 1, ...c }));
