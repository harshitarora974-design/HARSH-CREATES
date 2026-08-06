import { defineConfig } from "drizzle-kit";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const sqlHost = process.env.SQL_HOST;
const sqlDbName = process.env.SQL_DB_NAME;
const user = process.env.SQL_USER || process.env.SQL_ADMIN_USER;
const password = process.env.SQL_PASSWORD || process.env.SQL_ADMIN_PASSWORD;

const dbCredentials = connectionString
  ? { url: connectionString, ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false }
  : {
      host: sqlHost || "localhost",
      port: parseInt(process.env.SQL_PORT || "5432", 10),
      user: user || "postgres",
      password: password || "",
      database: sqlDbName || "harshcreates",
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
    };

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  schemaFilter: ["public"],
  dbCredentials,
  verbose: true,
});
