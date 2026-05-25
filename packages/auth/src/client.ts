import { createAuthClient } from "better-auth/react";

/**
 * Browser-side Better Auth client (React).
 * `baseURL` points to the auth server origin (handler mounted at /api/auth).
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL,
});

export const { signIn, signUp, signOut, useSession, getSession } = authClient;
