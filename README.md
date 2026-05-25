# app-base

Base monorepo for portfolio projects.

## Stack

- **Monorepo:** Turborepo + pnpm workspaces
- **Frontend:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v3 · shadcn/ui · TanStack Query · React Hook Form · Zod
- **Backend:** Hono (Node.js) · TypeScript · Zod
- **ORM / DB:** Drizzle ORM · PostgreSQL (Neon) via `pg`
- **Auth:** Better Auth (email/password + GitHub OAuth)

## Structure

```
apps/
  web-template/   # Next.js starter
  api-template/   # Hono starter
packages/
  tsconfig/       # shared TS configs
  eslint-config/  # shared ESLint rules
  db/             # Drizzle + Neon, client, schema, migrations
  auth/           # Better Auth — Next.js + Hono middleware, AuthUser type
  shared/         # Zod schemas, utils, API_ROUTES, error codes
  ui/             # Tailwind preset, shadcn/ui, AppShell, PageHeader, ...
```

## Quick start

```bash
pnpm install

# copy and fill in the environment variables
cp apps/web-template/.env.local.example apps/web-template/.env.local
cp apps/api-template/.env.example apps/api-template/.env

# generate and run migrations (after setting DATABASE_URL)
pnpm --filter @repo/db db:generate
pnpm --filter @repo/db db:migrate

# run web (3000) + api (3001) in parallel
pnpm dev
```

## Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | web-template + api-template together         |
| `pnpm build`      | build all packages and apps                  |
| `pnpm lint`       | ESLint                                        |
| `pnpm typecheck`  | type checking (tsc --noEmit)                 |
| `pnpm base:check` | preview boilerplate updates (in a project)   |
| `pnpm base:pull`  | merge boilerplate updates (in a project)     |

## Using this as a boilerplate

This is a **living boilerplate**: start new projects from it and keep improving it in
both directions. Create projects with `git clone` (not `cp -R`) so they share history
and can sync. See [`docs/BOILERPLATE.md`](docs/BOILERPLATE.md) for the full workflow
(starting a project, pulling updates, backporting improvements, commit conventions).
