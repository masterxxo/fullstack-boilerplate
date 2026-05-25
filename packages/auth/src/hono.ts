import type { MiddlewareHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import { auth } from "./auth.js";
import type { AuthUser } from "./types.js";

/** Hono context variables set by `requireAuth`. */
export type AuthVariables = {
  user: AuthUser;
};

/**
 * Hono middleware that requires an active session.
 * Throws `HTTPException` 401 when no session exists — the API's global error
 * handler maps it to the unified error response.
 */
export const requireAuth: MiddlewareHandler<{ Variables: AuthVariables }> = async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    throw new HTTPException(401, { message: "No active session." });
  }

  c.set("user", session.user);
  await next();
};
