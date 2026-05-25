/** Standardized error codes used across the monorepo. */
export enum ErrorCode {
  BadRequest = "BAD_REQUEST",
  Unauthorized = "UNAUTHORIZED",
  Forbidden = "FORBIDDEN",
  NotFound = "NOT_FOUND",
  Conflict = "CONFLICT",
  ValidationError = "VALIDATION_ERROR",
  Internal = "INTERNAL_SERVER_ERROR",
}

/** Maps an error code to its HTTP status. */
export const ERROR_STATUS: Record<ErrorCode, number> = {
  [ErrorCode.BadRequest]: 400,
  [ErrorCode.Unauthorized]: 401,
  [ErrorCode.Forbidden]: 403,
  [ErrorCode.NotFound]: 404,
  [ErrorCode.Conflict]: 409,
  [ErrorCode.ValidationError]: 422,
  [ErrorCode.Internal]: 500,
};

/** Maps an error code to a user-facing message. */
export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  [ErrorCode.BadRequest]: "Bad request.",
  [ErrorCode.Unauthorized]: "Authentication required.",
  [ErrorCode.Forbidden]: "You do not have access to this resource.",
  [ErrorCode.NotFound]: "Resource not found.",
  [ErrorCode.Conflict]: "Conflict with the current state of the resource.",
  [ErrorCode.ValidationError]: "The submitted data is invalid.",
  [ErrorCode.Internal]: "Internal server error.",
};

/** Returns the error code matching an HTTP status (fallback: INTERNAL_SERVER_ERROR). */
export function statusToErrorCode(status: number): ErrorCode {
  const match = (Object.keys(ERROR_STATUS) as ErrorCode[]).find(
    (code) => ERROR_STATUS[code] === status,
  );
  return match ?? ErrorCode.Internal;
}

/** Application error carrying a code, HTTP status and optional details. */
export class AppError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly details?: unknown;

  constructor(code: ErrorCode, message?: string, details?: unknown) {
    super(message ?? ERROR_MESSAGES[code]);
    this.name = "AppError";
    this.code = code;
    this.status = ERROR_STATUS[code];
    this.details = details;
  }
}
