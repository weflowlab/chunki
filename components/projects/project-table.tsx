import type { ProjectItem } from "./types";

/** 좁은 화면에서는 행을 쌓아 보여준다. display가 바뀌어도 표 의미가 남도록 role을 명시한다. */
export function ProjectTable({ rows }: { rows: ProjectItem[] }) {
  return (
    <table role="table" className="mt-8 block w-full border-t-2 border-ink text-left md:table md:table-fixed">
      <caption className="sr-only">시공실적: 연도, 공사명, 발주처, 종류, 공사기간</caption>
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row" className="border-b border-line text-[15px] text-muted">
          <th role="columnheader" scope="col" className="w-20 py-3.5 font-semibold">연도</th>
          <th role="columnheader" scope="col" className="py-3.5 pr-6 font-semibold">공사명</th>
          <th role="columnheader" scope="col" className="w-[21%] py-3.5 pr-6 font-semibold">발주처</th>
          <th role="columnheader" scope="col" className="w-36 py-3.5 pr-4 font-semibold">종류</th>
          <th role="columnheader" scope="col" className="w-[19%] py-3.5 font-semibold">공사기간</th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="block md:table-row-group">
        {rows.map((p) => (
          <tr key={p.id} id={`row-${p.id}`} tabIndex={-1} role="row" className="flex flex-wrap gap-x-3 border-b border-line py-4 text-[15px] text-muted md:table-row md:py-0 md:hover:bg-mist">
            <td role="cell" className="order-2 tabular-nums md:py-4 md:align-top">{p.year ?? "미상"}</td>
            <td role="cell" className="order-1 mb-1.5 w-full text-[17px] leading-snug font-semibold text-ink md:mb-0 md:w-auto md:py-4 md:pr-6 md:align-top md:text-base">{p.title}</td>
            <td role="cell" className="order-4 w-full empty:hidden md:w-auto md:py-4 md:pr-6 md:align-top md:empty:table-cell">{p.client}</td>
            <td role="cell" className="order-3 md:py-4 md:pr-4 md:align-top">{p.category}</td>
            <td role="cell" className="order-5 w-full tabular-nums empty:hidden md:w-auto md:py-4 md:align-top md:empty:table-cell">{p.period}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
