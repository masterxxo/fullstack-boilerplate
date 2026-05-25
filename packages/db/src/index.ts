import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { users } from "./schema/users.js";
import { user } from "./schema/auth.js";

export * from "./client.js";
export * as schema from "./schema/index.js";

// Re-export the most commonly used Drizzle operators / helpers.
export {
  and,
  asc,
  desc,
  eq,
  gt,
  gte,
  ilike,
  inArray,
  like,
  lt,
  lte,
  ne,
  or,
  sql,
} from "drizzle-orm";

// Domain types inferred from the schema.
export type AppUser = InferSelectModel<typeof users>;
export type NewAppUser = InferInsertModel<typeof users>;
export type AuthUserRow = InferSelectModel<typeof user>;

export type { InferInsertModel, InferSelectModel } from "drizzle-orm";
