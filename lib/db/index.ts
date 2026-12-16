import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;

/** DATABASE_URL이 없으면 null. 조회는 초기 데이터로 대체하고, 저장은 반드시 실패로 안내한다. */
export const db = url ? drizzle(neon(url), { schema }) : null;
