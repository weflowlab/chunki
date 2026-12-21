import type { PublicProject } from "@/lib/data";
import { formatPeriod } from "@/lib/period";

/** 브라우저로 보내는 필드. 빈 값은 빼서 전송량을 줄인다. */
export type ProjectItem = {
  id: number;
  title: string;
  category: string;
  year?: number;
  client?: string;
  period?: string;
  images?: string[];
};

export function toProjectItem({ id, title, category, year, client, period, images }: PublicProject): ProjectItem {
  return {
    id,
    title,
    category,
    ...(year !== null && { year }),
    ...(client && { client }),
    ...(period && { period: formatPeriod(period) }),
    ...(images.length > 0 && { images }),
  };
}

