import type { auth } from "./auth.js";

/** Full Better Auth session (session + user). */
export type Session = typeof auth.$Infer.Session;

/** Common authenticated-user type used across the monorepo. */
export type AuthUser = Session["user"];
