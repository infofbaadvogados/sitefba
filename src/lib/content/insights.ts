import { desc, eq } from "drizzle-orm";
import insightsSeedJson from "@/content/insights-seed.json";
import { ensureInsightsTable, getDb, isDatabaseConfigured } from "@/lib/db";
import { insights, type InsightRow } from "@/lib/db/schema";
import type {
  InsightArticle,
  InsightSection,
  InsightStatus,
} from "@/types/content";

const seedArticlesData = insightsSeedJson as InsightArticle[];

export interface InsightInput {
  slug: string;
  category: string;
  practiceSlug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  status: InsightStatus;
  sections: InsightSection[];
  keyTakeaways: string[];
}

function mapRowToPublicArticle(row: InsightRow): InsightArticle {
  return {
    slug: row.slug,
    category: row.category,
    practiceSlug: row.practiceSlug,
    title: row.title,
    excerpt: row.excerpt,
    publishedAt: row.publishedAt,
    readTime: row.readTime,
    author: row.author,
    sections: Array.isArray(row.sections) ? row.sections : [],
    keyTakeaways: Array.isArray(row.keyTakeaways) ? row.keyTakeaways : [],
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

function mapRowToAdminArticle(row: InsightRow): InsightArticle {
  return {
    ...mapRowToPublicArticle(row),
    id: row.id,
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

import {
  estimateReadTime,
  formatDefaultPublishedAt,
  slugifyInsight,
} from "./insights-utils";

export { estimateReadTime, formatDefaultPublishedAt, slugifyInsight };

export function getSeedInsights(): InsightArticle[] {
  return seedArticlesData;
}

export async function getPublishedInsights(): Promise<InsightArticle[]> {
  if (!isDatabaseConfigured()) {
    return seedArticlesData;
  }

  try {
    await ensureInsightsTable();
    const db = getDb();
    const rows = await db
      .select()
      .from(insights)
      .where(eq(insights.status, "published"))
      .orderBy(desc(insights.id));

    if (rows.length === 0) {
      const total = await db.select({ id: insights.id }).from(insights).limit(1);
      if (total.length === 0) {
        return seedArticlesData;
      }
      return [];
    }

    return rows.map(mapRowToPublicArticle);
  } catch (error) {
    console.error("[insights] Falha ao consultar Turso, usando fallback JSON:", error);
    return seedArticlesData;
  }
}

export async function getAllInsightsForAdmin(): Promise<InsightArticle[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }

  await ensureInsightsTable();
  const db = getDb();
  const rows = await db.select().from(insights).orderBy(desc(insights.id));
  return rows.map(mapRowToAdminArticle);
}

export async function getInsightBySlug(
  slug: string,
  options: { includeDrafts?: boolean } = {},
): Promise<InsightArticle | undefined> {
  if (!isDatabaseConfigured()) {
    return seedArticlesData.find((article) => article.slug === slug);
  }

  try {
    await ensureInsightsTable();
    const db = getDb();
    const rows = await db
      .select()
      .from(insights)
      .where(eq(insights.slug, slug))
      .limit(1);

    const row = rows[0];
    if (row) {
      if (!options.includeDrafts && row.status !== "published") {
        return undefined;
      }
      return options.includeDrafts
        ? mapRowToAdminArticle(row)
        : mapRowToPublicArticle(row);
    }

    const total = await db.select({ id: insights.id }).from(insights).limit(1);
    if (total.length === 0) {
      return seedArticlesData.find((article) => article.slug === slug);
    }

    return undefined;
  } catch (error) {
    console.error("[insights] Falha ao buscar artigo por slug, usando fallback JSON:", error);
    return seedArticlesData.find((article) => article.slug === slug);
  }
}

export async function getInsightById(
  id: number,
): Promise<InsightArticle | undefined> {
  if (!isDatabaseConfigured()) {
    return undefined;
  }

  await ensureInsightsTable();
  const db = getDb();
  const rows = await db
    .select()
    .from(insights)
    .where(eq(insights.id, id))
    .limit(1);

  return rows[0] ? mapRowToAdminArticle(rows[0]) : undefined;
}

export async function getInsightsByPractice(
  practiceSlug: string,
): Promise<InsightArticle[]> {
  const all = await getPublishedInsights();
  return all.filter((article) => article.practiceSlug === practiceSlug);
}

export function getInsightCategories(articles: InsightArticle[]): string[] {
  return Array.from(new Set(articles.map((article) => article.category)));
}

export async function createInsightRecord(
  input: InsightInput,
): Promise<InsightArticle> {
  await ensureInsightsTable();
  const db = getDb();
  const now = new Date().toISOString();

  const [created] = await db
    .insert(insights)
    .values({
      slug: input.slug,
      category: input.category,
      practiceSlug: input.practiceSlug,
      title: input.title,
      excerpt: input.excerpt,
      publishedAt: input.publishedAt,
      readTime: input.readTime,
      author: input.author,
      status: input.status,
      sections: input.sections,
      keyTakeaways: input.keyTakeaways,
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  return mapRowToAdminArticle(created);
}

export async function updateInsightRecord(
  id: number,
  input: InsightInput,
): Promise<InsightArticle | undefined> {
  await ensureInsightsTable();
  const db = getDb();
  const now = new Date().toISOString();

  const [updated] = await db
    .update(insights)
    .set({
      slug: input.slug,
      category: input.category,
      practiceSlug: input.practiceSlug,
      title: input.title,
      excerpt: input.excerpt,
      publishedAt: input.publishedAt,
      readTime: input.readTime,
      author: input.author,
      status: input.status,
      sections: input.sections,
      keyTakeaways: input.keyTakeaways,
      updatedAt: now,
    })
    .where(eq(insights.id, id))
    .returning();

  return updated ? mapRowToAdminArticle(updated) : undefined;
}

export async function deleteInsightRecord(id: number): Promise<string | undefined> {
  await ensureInsightsTable();
  const db = getDb();
  const [deleted] = await db
    .delete(insights)
    .where(eq(insights.id, id))
    .returning({ slug: insights.slug });

  return deleted?.slug;
}

export async function toggleInsightStatusRecord(
  id: number,
): Promise<InsightArticle | undefined> {
  const existing = await getInsightById(id);
  if (!existing) return undefined;

  const nextStatus: InsightStatus =
    existing.status === "published" ? "draft" : "published";

  const db = getDb();
  const [updated] = await db
    .update(insights)
    .set({
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(insights.id, id))
    .returning();

  return updated ? mapRowToAdminArticle(updated) : undefined;
}

export async function seedInsightsIntoDb(
  options: { updateExisting?: boolean } = {},
): Promise<{
  inserted: number;
  updated: number;
  skipped: number;
}> {
  await ensureInsightsTable();
  const db = getDb();
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  for (const article of seedArticlesData) {
    const existing = await db
      .select({ id: insights.id })
      .from(insights)
      .where(eq(insights.slug, article.slug))
      .limit(1);

    if (existing.length > 0) {
      if (options.updateExisting) {
        await db
          .update(insights)
          .set({
            category: article.category,
            practiceSlug: article.practiceSlug,
            title: article.title,
            excerpt: article.excerpt,
            publishedAt: article.publishedAt,
            readTime: article.readTime,
            author: article.author,
            sections: article.sections,
            keyTakeaways: article.keyTakeaways,
            updatedAt: new Date().toISOString(),
          })
          .where(eq(insights.id, existing[0].id));
        updated += 1;
      } else {
        skipped += 1;
      }
      continue;
    }

    const now = new Date().toISOString();
    await db.insert(insights).values({
      slug: article.slug,
      category: article.category,
      practiceSlug: article.practiceSlug,
      title: article.title,
      excerpt: article.excerpt,
      publishedAt: article.publishedAt,
      readTime: article.readTime,
      author: article.author,
      status: article.status ?? "published",
      sections: article.sections,
      keyTakeaways: article.keyTakeaways,
      createdAt: now,
      updatedAt: now,
    });
    inserted += 1;
  }

  return { inserted, updated, skipped };
}
