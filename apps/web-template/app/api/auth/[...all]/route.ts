import { auth } from "@repo/auth";
import { toNextJsHandler } from "better-auth/next-js";

// Handler Better Auth montowany pod /api/auth/*.
export const { GET, POST } = toNextJsHandler(auth);
