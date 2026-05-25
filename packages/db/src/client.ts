import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema/index.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString && process.env.NODE_ENV === "production") {
  // Warn instead of throwing at import time so builds don't require a live database.
  console.warn("[@repo/db] DATABASE_URL is not set.");
}

/** PostgreSQL connection pool (Neon via a plain connection string). */
export const pool = new Pool({ connectionString });

/** Drizzle client with the schema attached. */
export const db = drizzle(pool, { schema });

export type Database = typeof db;
