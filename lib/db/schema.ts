import { boolean, index, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

const createdAt = timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const notices = pgTable("notices", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  pinned: boolean("pinned").notNull().default(false),
  published: boolean("published").notNull().default(true),
  createdAt,
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  client: text("client").notNull().default(""),
  period: text("period").notNull().default(""),
  year: integer("year"),
  category: text("category").notNull().default("기타"),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  createdAt,
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  category: text("category").notNull(),
  message: text("message").notNull(),
  status: text("status").$type<"new" | "done">().notNull().default("new"),
  /** 처리완료로 바꾼 시각. 개인정보처리방침에 따라 이때부터 1년 뒤 삭제한다. */
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt,
});

/** 로그인·문의 폼 과다 요청 제한용. key에는 IP 원문 대신 해시를 저장한다. */
export const attempts = pgTable(
  "attempts",
  { id: serial("id").primaryKey(), key: text("key").notNull(), createdAt },
  (t) => [index("attempts_key_created_idx").on(t.key, t.createdAt)],
);

export type Notice = typeof notices.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
