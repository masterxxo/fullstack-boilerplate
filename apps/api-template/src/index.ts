import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { ZodError } from "zod";
import {
  API_ROUTES,
  AppError,
  ERROR_MESSAGES,
  ERROR_STATUS,
  ErrorCode,
  statusToErrorCode,
} from "@repo/shared";
import { requireAuth, type AuthVariables } from "@repo/auth/hono";
import { db, eq, schema } from "@repo/db";

const app = new Hono<{ Variables: AuthVariables }>();

const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// CORS — allowed origins from env (with credentials for session cookies).
app.use(
  "*",
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : "*",
    credentials: true,
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);

// GET /health — server status.
app.get(API_ROUTES.health, (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

// GET /me — requires a session; returns the user profile from the app `users` table.
app.get(API_ROUTES.me, requireAuth, async (c) => {
  const authUser = c.get("user");

  const [appUser] = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.betterAuthId, authUser.id))
    .limit(1);

  if (!appUser) {
    throw new AppError(ErrorCode.NotFound, "User profile does not exist.");
  }

  return c.json({ user: appUser });
});

// Global error handler — maps errors to the unified shape with an ErrorCode.
app.onError((err, c) => {
  if (err instanceof ZodError) {
    const status = ERROR_STATUS[ErrorCode.ValidationError] as ContentfulStatusCode;
    return c.json(
      {
        error: {
          code: ErrorCode.ValidationError,
          message: ERROR_MESSAGES[ErrorCode.ValidationError],
          details: err.flatten(),
        },
      },
      status,
    );
  }

  if (err instanceof AppError) {
    return c.json(
      { error: { code: err.code, message: err.message, details: err.details } },
      err.status as ContentfulStatusCode,
    );
  }

  if (err instanceof HTTPException) {
    const code = statusToErrorCode(err.status);
    return c.json(
      { error: { code, message: err.message || ERROR_MESSAGES[code] } },
      err.status as ContentfulStatusCode,
    );
  }

  console.error("[api] Unhandled error:", err);
  const status = ERROR_STATUS[ErrorCode.Internal] as ContentfulStatusCode;
  return c.json(
    { error: { code: ErrorCode.Internal, message: ERROR_MESSAGES[ErrorCode.Internal] } },
    status,
  );
});

const port = Number(process.env.PORT ?? 3001);

serve({ fetch: app.fetch, port }, (info) => {
  console.info(`[api] Listening on http://localhost:${info.port}`);
});

export type AppType = typeof app;
