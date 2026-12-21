/** 공사기간 하나(예: "08. 10. 28", "2014.5.15.", "200107", "20261008")를 "2008.10.28" 꼴로 맞춘다. 날짜가 아니면 그대로 둔다. */
function formatDatePart(raw: string): string {
  const text = raw.replace(/\s+/g, "").replace(/\.+$/, "");
  if (!text) return "";
  const parts = /^\d{8}$/.test(text)
    ? [text.slice(0, 4), text.slice(4, 6), text.slice(6)]
    : /^\d{6}$/.test(text) ? [text.slice(0, 4), text.slice(4)] : text.split(/[./-]/);
  if (!parts.every((n) => /^\d{1,4}$/.test(n)) || parts.length > 3) return raw.trim();
  const [y, ...rest] = parts;
  const year = y.length === 4 ? y : y.length === 2 ? `${Number(y) >= 90 ? 19 : 20}${y}` : null;
  if (!year) return raw.trim();
  return [year, ...rest.map((n) => n.padStart(2, "0"))].join(".");
}

/** 옛 게시판에서 옮긴 공사기간의 띄어쓰기·자릿수를 "2008.10.28 ~ 2008.11.20"으로 통일한다. */
export function formatPeriod(period: string): string {
  // "20261008-20261010"처럼 붙여 쓴 숫자 날짜 사이의 하이픈은 기간 구분으로 본다.
  const sides = (/^\s*\d{6,8}\s*-\s*\d{6,8}\s*$/.test(period) ? period.replace("-", "~") : period).split(/~+/);
  if (sides.length > 2) return period.trim();
  const [from, to] = sides.map(formatDatePart);
  return sides.length === 1 ? from : [from, to].filter(Boolean).join(" ~ ") + (to ? "" : " ~");
}

/** 입력하는 동안 숫자만 남겨 "2024.03.01 ~ 2024.04.30" 꼴로 점과 물결을 채워 넣는다. 구분 기호는 다음 숫자가 올 때 붙는다. */
export function maskPeriod(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  const date = (d: string) => [d.slice(0, 4), d.slice(4, 6), d.slice(6, 8)].filter(Boolean).join(".");
  const to = date(digits.slice(8));
  return to ? `${date(digits.slice(0, 8))} ~ ${to}` : date(digits);
}

/** 서식을 다시 채운 뒤에도 커서가 같은 숫자 뒤에 머물도록 위치를 돌려준다. */
export function caretAfterDigits(masked: string, digitCount: number): number {
  if (digitCount === 0) return 0;
  let seen = 0;
  for (let i = 0; i < masked.length; i++) if (/\d/.test(masked[i]) && ++seen === digitCount) return i + 1;
  return masked.length;
}
