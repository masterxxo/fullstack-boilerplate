import { createMiddleware } from "hono/factory";
import type { z, ZodSchema } from "zod";
import { AppError, ErrorCode } from "@repo/shared";

/**
 * Middleware that validates the request body against a Zod schema.
 * On success the parsed data is available via `c.get("body")`.
 * On failure it throws `AppError(VALIDATION_ERROR)` (mapped by the global handler).
 *
 *   app.post("/x", validateBody(mySchema), (c) => {
 *     const body = c.get("body"); // fully typed
 *   });
 */
export function validateBody<TSchema extends ZodSchema>(schema: TSchema) {
  return createMiddleware<{ Variables: { body: z.infer<TSchema> } }>(async (c, next) => {
    const json = await c.req.json().catch(() => null);
    const parsed = schema.safeParse(json);

    if (!parsed.success) {
      throw new AppError(ErrorCode.ValidationError, undefined, parsed.error.flatten());
    }

    c.set("body", parsed.data);
    await next();
  });
}
