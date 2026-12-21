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
    // 넓은 화면에서는 글자 밑줄이 사진 아래 끝에 딱 닿도록 아래로 붙이고, 밑줄을 테두리로 그린다.
    <a href={mapUrl(name)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-court md:items-end">
      <span className="border-b border-current pb-0.5 leading-tight">네이버지도에서 찾기</span><span className="sr-only"> ({name}, 새 창)</span>
    </a>
  );
}

/** 구장마다 왼쪽에 사진, 오른쪽에 이용 안내. 좁은 화면에서는 사진 아래로 내려간다. */
export function CourtDirectory({ courts }: { courts: Court[] }) {
  return (
    <ul className="border-t-2 border-ink">
      {courts.map((c, i) => (
        <li key={c.id} data-court={c.id} className={`grid gap-6 border-b border-line py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-10 lg:gap-14 ${highlight}`}>
          {/* 넓은 화면에서는 사진이 오른쪽 설명 높이만큼 늘어나 아래 끝이 맞는다. */}
          <CourtPhoto court={c} sizes="(min-width: 768px) 42vw, 100vw" className="lg:aspect-auto lg:h-full lg:min-h-80" />
          <div className="flex flex-col">
            <p className="text-[13px] font-bold tracking-wider text-court tabular-nums">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-2xl leading-snug font-bold md:text-[28px]">{c.name}</h3>
            <dl className="mt-6 grid grid-cols-[80px_1fr] gap-y-4 border-t border-line pt-6 leading-relaxed md:text-[17px]">
              <dt className="text-muted">코트</dt><dd><Parts value={c.surface} /></dd>
              <dt className="text-muted">운영시간</dt><dd><Parts value={c.hours} /></dd>
              <dt className="text-muted">예약</dt><dd><Booking value={c.booking} /></dd>
              <dt className="text-muted">주차</dt><dd>{c.parking}</dd>
            </dl>
            <div className="mt-7">
              <a href={`tel:${c.phone}`} aria-label={`${c.name} 전화 ${c.phone}`} className={buttonClass("primary", "w-full tabular-nums sm:w-auto")}>전화 {c.phone}</a>
            </div>
            {/* 넓은 화면에서는 맨 아래로 밀어 사진 아래 끝과 맞춘다. */}
            <div className="mt-2 md:mt-auto md:pt-1.5">
              <MapLink name={c.name} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
