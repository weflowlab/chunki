/**
 * 자료실 초기 데이터. 옛 홈페이지(chun-ki.com/board/zboard.php?id=pds) 자료실 1~5번 글의 첨부파일이다.
 * 6번 공사지명원은 등기부등본(주민등록번호 일부, 임원 자택 주소)과 인감증명서가 들어 있어 올리지 않았다.
 * DB가 있으면 npm run db:seed로 downloads 표에 한 번 넣고, 이후로는 관리자 화면에서 관리한다.
 * DB가 연결되지 않은 환경에서는 자료실 화면이 이 목록을 그대로 보여준다.
 */
export const downloadsSeed = [
  {
    title: "DecoTurf 테니스장 바닥재 제안서",
    description: "DecoTurf 소개와 ITF 인증서, 단면 구성, 공법 제안, 2013년까지의 시공 실적과 사진, 시방서, 유지관리 방법을 담았습니다.",
    url: "/files/pds/decoturf-proposal-2014.pdf",
    fileName: "천기산업개발_DecoTurf_테니스장_제안서_2014.pdf",
    size: 5572514,
    pages: 34,
    createdAt: new Date("2014-01-15T10:00:00+09:00"),
  },
  {
    title: "체육시설 바닥재 종합 카탈로그",
    description: "테니스장, 인조잔디, 육상트랙, 실내체육관, 인라인스케이트장, 다목적구장, 헬스장 바닥재를 한 권에 정리했습니다.",
    url: "/files/pds/chunki-catalogue.pdf",
    fileName: "천기산업개발_체육시설바닥재_종합카탈로그.pdf",
    size: 3342996,
    pages: 24,
    createdAt: new Date("2012-07-27T10:04:00+09:00"),
  },
  {
    title: "Deco Sports 다목적구장 바닥재 제안서",
    description: "제품 구성과 특성, 농구장·배드민턴장 규격과 시공 도면, 시공 사진, 시방서를 담았습니다.",
    url: "/files/pds/decosports-proposal.pdf",
    fileName: "천기산업개발_DecoSports_다목적구장_제안서.pdf",
    size: 2088709,
    pages: 17,
    createdAt: new Date("2012-07-27T10:03:00+09:00"),
  },
  {
    title: "Street Ice 인라인스케이트장 바닥재 제안서",
    description: "제품 구성과 특성, 인라인스케이트장 표준 규격, 시공 실적, 시방서를 담았습니다.",
    url: "/files/pds/streetice-proposal.pdf",
    fileName: "천기산업개발_StreetIce_인라인스케이트장_제안서.pdf",
    size: 3628613,
    pages: 22,
    createdAt: new Date("2012-07-27T10:02:00+09:00"),
  },
  {
    title: "DecoTurf 테니스장 바닥재 자재설명서",
    description: "인증서, 단면 구성과 특성, 테니스장 공법 제안, 주요 시공 실적, 시방서, 유지관리 방법을 담았습니다.",
    url: "/files/pds/decoturf-guide.pdf",
    fileName: "천기산업개발_DecoTurf_테니스장_자재설명서.pdf",
    size: 5111915,
    pages: 34,
    createdAt: new Date("2012-07-27T10:01:00+09:00"),
  },
];
