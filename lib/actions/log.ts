import "server-only";

/** drizzle 오류 메시지에는 입력값(개인정보)이 포함되므로 원인만 기록한다. */
export function logError(where: string, error: unknown) {
  const cause = error instanceof Error && error.cause instanceof Error ? error.cause : null;
  console.error(`[${where}]`, cause?.message ?? (error instanceof Error ? error.name : "unknown error"));
}
