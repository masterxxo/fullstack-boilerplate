import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth.js";

/**
 * Application table holding user profiles.
 * Linked 1:1 to the Better Auth identity via `betterAuthId`.
 */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  betterAuthId: text("better_auth_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
