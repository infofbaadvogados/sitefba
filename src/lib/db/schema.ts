import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import type { InsightSection, InsightStatus } from "@/types/content";

export const insights = sqliteTable("insights", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(),
  practiceSlug: text("practice_slug").notNull(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  publishedAt: text("published_at").notNull(),
  readTime: text("read_time").notNull(),
  author: text("author").notNull(),
  status: text("status").$type<InsightStatus>().notNull().default("published"),
  sections: text("sections", { mode: "json" })
    .$type<InsightSection[]>()
    .notNull(),
  keyTakeaways: text("key_takeaways", { mode: "json" })
    .$type<string[]>()
    .notNull(),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export type InsightRow = typeof insights.$inferSelect;
export type NewInsightRow = typeof insights.$inferInsert;
