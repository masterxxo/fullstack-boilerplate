/** API routes shared between the frontend and backend. */
export const API_ROUTES = {
  health: "/health",
  me: "/me",
  auth: "/api/auth",
} as const;

export type ApiRoutes = typeof API_ROUTES;
export type ApiRoute = ApiRoutes[keyof ApiRoutes];
