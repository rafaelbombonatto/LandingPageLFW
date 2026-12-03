import { defineConfig } from "drizzle-kit";

// `drizzle-kit generate` only reads the schema and does not need a database
// connection, so DATABASE_URL is only required for commands like `db:push`.
export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
