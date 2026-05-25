import { authMiddleware } from "@repo/auth/middleware";

// Protects /dashboard/* — unauthenticated users are sent to /login.
export default authMiddleware({
  protectedPaths: ["/dashboard"],
  loginPath: "/login",
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
