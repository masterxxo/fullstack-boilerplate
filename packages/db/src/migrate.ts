import "dotenv/config";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db, pool } from "./client.js";

/** Runs Drizzle migrations from the ./drizzle folder. */
async function main(): Promise<void> {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL must be set to run migrations.");
  }

  console.info("[@repo/db] Running migrations...");
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.info("[@repo/db] Migrations complete.");
  await pool.end();
}

main().catch((error: unknown) => {
  console.error("[@repo/db] Migrations failed:", error);
  process.exit(1);
});
