import { asc, desc, sql } from "drizzle-orm";
import { projects } from "./schema";

/**
 * 같은 해 실적끼리 줄 세울 날짜: 준공일, 없으면 착공일. lib/period.ts의 periodSortKey와 같은 규칙이다.
 * 공사기간은 저장할 때 "2024.03.01 ~ 2024.04.30" 꼴로 맞춰지므로 문자열 비교로 날짜 순서가 된다.
 */
const dateKey = sql`case
  when trim(split_part(${projects.period}, '~', 2)) ~ '^\\d{4}\\.\\d{2}(\\.\\d{2})?$' then trim(split_part(${projects.period}, '~', 2))
  when trim(split_part(${projects.period}, '~', 1)) ~ '^\\d{4}\\.\\d{2}(\\.\\d{2})?$' then trim(split_part(${projects.period}, '~', 1))
end`;

/** 최신순: 연도 → 준공(착공)일 → 나중 등록 순 */
export const newestFirst = [sql`${projects.year} desc nulls last`, sql`${dateKey} desc nulls last`, desc(projects.id)];
/** 오래된순: 연도 → 준공(착공)일 → 먼저 등록 순 */
export const oldestFirst = [sql`${projects.year} asc nulls last`, sql`${dateKey} asc nulls last`, asc(projects.id)];
