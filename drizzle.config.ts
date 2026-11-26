import { defineConfig } from "drizzle-kit";

const url = process.env.TURSO_DATABASE_URL?.trim() || "file:local.db";
const isLocalFile = url.startsWith("file:");

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: isLocalFile ? "sqlite" : "turso",
  dbCredentials: isLocalFile
    ? { url }
    : {
        url,
        authToken: process.env.TURSO_AUTH_TOKEN?.trim(),
      },
});
