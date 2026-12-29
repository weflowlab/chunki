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

/** 자료실 파일. url은 public 폴더 경로(/files/...)이거나 관리자가 올린 저장소 주소다. */
export const downloads = pgTable("downloads", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  url: text("url").notNull(),
  fileName: text("file_name").notNull(),
  size: integer("size").notNull(),
  pages: integer("pages"),
  published: boolean("published").notNull().default(true),
  createdAt,
});

/** 면허·인증 페이지의 공사업 면허. sortOrder가 작은 것부터 표시한다. */
export const licenses = pgTable("licenses", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  number: text("number").notNull().default(""),
  registeredOn: text("registered_on").notNull().default(""),
  issuer: text("issuer").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  createdAt,
});

/** 면허·인증 페이지의 인증서·특허·시험성적서. groupName(예: 테니스 코트)별로 묶고, 묶음 안에서는 sortOrder 순서로 표시한다.
 * image는 public 폴더 경로(/images/certificates/...)이거나 관리자가 올린 저장소 주소다. */
export const certificates = pgTable("certificates", {
  id: serial("id").primaryKey(),
  groupName: text("group_name").notNull(),
  title: text("title").notNull(),
  subject: text("subject").notNull().default(""),
  holder: text("holder").notNull().default(""),
  issuer: text("issuer").notNull().default(""),
  number: text("number").notNull().default(""),
  period: text("period").notNull().default(""),
  image: text("image").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  published: boolean("published").notNull().default(true),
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
  /** 처리 완료로 바꾼 시각. 개인정보처리방침에 따라 이때부터 1년 뒤 삭제한다. */
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt,
});

/** 사이트 설정(예: SNS 링크 주소). key마다 값 하나를 둔다. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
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
export type Download = typeof downloads.$inferSelect;
export type License = typeof licenses.$inferSelect;
export type Certificate = typeof certificates.$inferSelect;
