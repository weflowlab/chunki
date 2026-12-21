import { buttonClass } from "@/components/ui";
import type { Court } from "@/data/courts";
import { CourtPhoto } from "./court-photo";

const PHONE = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;
const link = "font-semibold text-court underline underline-offset-4";
/** 메인 화면에서 구장을 눌러 들어왔을 때 잠시 강조 (CourtFocus가 data-highlight를 붙임) */
const highlight = "transition-colors duration-700 data-highlight:bg-court-light/15";
const mapUrl = (name: string) => `https://map.naver.com/p/search/${encodeURIComponent(name)}`;

function Booking({ value }: { value: string }) {
  if (PHONE.test(value.trim())) return <>전화 <a href={`tel:${value.trim()}`} className={`${link} whitespace-nowrap`}>{value}</a></>;
  return value;
}

/** "평일 … / 주말 …"처럼 나뉜 값이 중간에서 끊기지 않고 / 뒤에서 줄이 바뀌게 한다. */
function Parts({ value }: { value: string }) {
  const parts = value.split(" / ");
  return parts.map((part, i) => (
    <span key={i}>
      <span className="inline-block">{part}{i < parts.length - 1 && " /"}</span>{" "}
    </span>
  ));
}

function MapLink({ name }: { name: string }) {
  return (
    <a href={mapUrl(name)} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex min-h-11 items-center text-[15px]`}>
      네이버지도에서 찾기<span className="sr-only"> ({name}, 새 창)</span>
    </a>
  );
}

export function CourtDirectory({ courts }: { courts: Court[] }) {
  return (
    <>
      {/* 넓은 화면: 항목별로 비교하는 표 */}
      <table className="hidden w-full table-fixed border-t-2 border-ink text-left lg:table">
        <caption className="sr-only">운영 테니스장별 코트, 운영시간, 예약 방법, 주차, 문의 전화</caption>
        <thead>
          <tr className="border-b border-line text-[15px] text-muted">
            <th scope="col" className="w-[200px] py-4 pr-6 font-semibold"><span className="sr-only">사진</span></th>
            <th scope="col" className="w-[20%] py-4 pr-6 font-semibold">테니스장</th>
            <th scope="col" className="w-[13%] py-4 pr-6 font-semibold">코트</th>
            <th scope="col" className="w-[15%] py-4 pr-6 font-semibold">운영시간</th>
            <th scope="col" className="w-[14%] py-4 pr-6 font-semibold">예약</th>
            <th scope="col" className="py-4 pr-4 font-semibold">주차</th>
            <th scope="col" className="w-[150px] py-4 font-semibold">문의 전화</th>
          </tr>
        </thead>
        <tbody>
          {courts.map((c) => (
            <tr key={c.id} data-court={c.id} className={`border-b border-line align-top leading-relaxed ${highlight}`}>
              <td className="py-6 pr-6"><CourtPhoto court={c} sizes="176px" /></td>
              <th scope="row" className="py-6 pr-6">
                <span className="block text-xl leading-snug font-bold">{c.name}</span>
                <MapLink name={c.name} />
              </th>
              <td className="py-6 pr-6"><Parts value={c.surface} /></td>
              <td className="py-6 pr-6"><Parts value={c.hours} /></td>
              <td className="py-6 pr-6"><Booking value={c.booking} /></td>
              <td className="py-6 pr-4">{c.parking}</td>
              <td className="py-5">
                <a href={`tel:${c.phone}`} aria-label={`${c.name} 전화 ${c.phone}`} className={buttonClass("outline", "px-3! whitespace-nowrap tabular-nums")}>{c.phone}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 좁은 화면: 구장별로 읽고 바로 전화 */}
      <ul className="border-t-2 border-ink md:grid md:grid-cols-2 md:gap-x-10 lg:hidden">
        {courts.map((c) => (
          <li key={c.id} data-court={c.id} className={`flex flex-col border-b border-line py-8 ${highlight}`}>
            <div className="mb-5"><CourtPhoto court={c} sizes="(min-width: 768px) 50vw, 100vw" /></div>
            <h3 className="text-2xl leading-snug font-bold">{c.name}</h3>
            <dl className="mt-4 mb-5 grid grid-cols-[72px_1fr] gap-y-2 leading-relaxed">
              <dt className="text-muted">코트</dt><dd><Parts value={c.surface} /></dd>
              <dt className="text-muted">운영시간</dt><dd><Parts value={c.hours} /></dd>
              <dt className="text-muted">예약</dt><dd><Booking value={c.booking} /></dd>
              <dt className="text-muted">주차</dt><dd>{c.parking}</dd>
            </dl>
            <div className="mt-auto">
              <a href={`tel:${c.phone}`} aria-label={`${c.name} 전화 ${c.phone}`} className={buttonClass("primary", "w-full tabular-nums")}>전화 {c.phone}</a>
              <div className="mt-2 text-center"><MapLink name={c.name} /></div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
