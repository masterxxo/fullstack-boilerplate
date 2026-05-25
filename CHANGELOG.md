# Changelog

Backport-worthy changes to the boilerplate. After running `pnpm base:check` in a
derived project, review this file to see what's new and worth pulling.

Format loosely follows [Keep a Changelog](https://keepachangelog.com/). Dates are absolute.

## [Unreleased]

- docs: two-way boilerplate sync workflow (`pnpm base:check` / `pnpm base:pull`),
  commit conventions, and the "keep the boilerplate in sync" rule.

## 2026-05-25 — Initial

- Turborepo + pnpm workspaces base for portfolio projects.
- Apps: `web-template` (Next.js 15, Tailwind v3, shadcn/ui, TanStack Query, RHF + Zod,
  Better Auth, dark mode) and `api-template` (Hono, CORS, global error handler,
  `validateBody`, `/health` + `/me`).
- Packages: `tsconfig`, `eslint-config`, `db` (Drizzle + Neon/pg), `auth`
  (Better Auth: Next + Hono), `shared` (Zod, utils, error codes), `ui`
  (Tailwind preset + components).
