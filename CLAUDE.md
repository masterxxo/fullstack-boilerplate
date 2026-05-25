# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Reusable base monorepo for portfolio projects (Turborepo + pnpm workspaces). Two app templates (`web-template` Next.js 15, `api-template` Hono) consuming six shared `@repo/*` packages. Package manager is **pnpm** (`packageManager` pinned). Every package name is `@repo/<name>`.

## Commands

```bash
pnpm dev                              # web-template (:3000) + api-template (:3001) in parallel
pnpm build                            # turbo build: next build (web) + tsc --noEmit (api)
pnpm typecheck                        # tsc --noEmit across all packages
pnpm lint                             # ESLint (separate from build — see gotchas)
pnpm format                           # prettier --write

pnpm --filter @repo/ui typecheck      # run one task in one package
pnpm --filter web-template build      # build a single app

pnpm --filter @repo/db db:generate    # generate SQL migration from schema
pnpm --filter @repo/db db:migrate     # apply migrations (needs DATABASE_URL)
pnpm --filter @repo/db db:studio      # Drizzle Studio
```

There is **no test suite** (intentionally deferred). Don't add one unless asked.

The API runs via **tsx** (no build step) — `pnpm --filter api-template dev` uses `tsx watch`. `build` for the API is just `tsc --noEmit` (typecheck), so it produces no `dist/` (its `turbo.json` sets empty `outputs`).

## Architecture

**Packages are consumed as raw TypeScript source — there is no per-package build step.** Each package's `exports` map points `types`/`default` straight at `src/index.ts` (or subpath `.ts` files). Next compiles them via `transpilePackages`; the API loads them via tsx. This is why dependency order matters at the type level but nothing emits `dist`.

Build order / dependency direction: `tsconfig` → `eslint-config` → `db` → `auth` → `shared` → `ui` → apps. `auth` depends on `db`; `ui` and `shared` are leaf-ish; apps depend on everything.

### Auth flow (the part that spans the most files)
- `@repo/auth` has **four separate entrypoints by runtime** to avoid pulling Node-only code (`pg`) into the wrong bundle:
  - `@repo/auth` (`.`) → the `betterAuth` server instance (imports `@repo/db` → `pg`; Node only).
  - `@repo/auth/client` → browser Better Auth React client (`signIn`/`signUp`/`useSession`).
  - `@repo/auth/middleware` → edge-safe `authMiddleware` factory (cookie check only, no DB).
  - `@repo/auth/hono` → `requireAuth` middleware (throws `HTTPException(401)`).
- Two-table user model: Better Auth owns `user`/`session`/`account`/`verification`; the app owns `users` (uuid PK, `betterAuthId` FK). A Better Auth `databaseHook` (`auth.ts`) inserts the app `users` row after signup. `GET /me` and the dashboard resolve the app profile via `betterAuthId`.
- The Better Auth HTTP handler lives in the **web app** at `app/api/auth/[...all]/route.ts`. The API and web share sessions via cookies (CORS `credentials: true`, `ALLOWED_ORIGINS` → Better Auth `trustedOrigins`).

### Error handling
`@repo/shared` defines `ErrorCode` (enum) + `ERROR_STATUS`/`ERROR_MESSAGES` maps + `AppError`. The Hono app's global `onError` (`api-template/src/index.ts`) maps `ZodError` / `AppError` / `HTTPException` → the standard `{ error: { code, message, details } }` shape matching `errorResponseSchema`. Throw `AppError(ErrorCode.X)` anywhere in the API to get a correctly-coded response.

### Styling
`@repo/ui` exports a Tailwind **v3 preset** (`@repo/ui/tailwind-preset`) + `@repo/ui/globals.css` (shadcn CSS variables, light/dark). Apps reference the preset in `tailwind.config.ts` and must include `../../packages/ui/src/**` in `content`. Dark mode is `class`-based via `next-themes`; the toggle lives in `Sidebar`. `cn` comes from `@repo/shared`, not a local `lib/utils`.

## Critical gotchas (do not "fix" without understanding)

- **Two Zod versions coexist on purpose.** Our packages use `zod@3`; Better Auth bundles its own `zod@4`. The `better-call` unmet-peer warning is benign (optional peer) — do not migrate our code to zod 4 to silence it.
- **Module resolution is split.** `tsconfig.base.json` = `Node16`; `tsconfig.nextjs.json` overrides to `Bundler`. Node-side packages (`db`, `auth`, `shared`) and `api-template` use Node16, so **their relative imports must carry `.js` extensions**. `ui` uses Bundler (extensionless).
- **`web-template/next.config.mjs` sets `webpack.resolve.extensionAlias` `.js`→`.ts`** so Next resolves those Node16-style `.js` imports inside transpiled packages. Keep it. `pg` is in `serverExternalPackages`.
- **`declaration: false` in `tsconfig.base.json`** avoids TS2742 on Better Auth's `createAuthClient`. Packages emit nothing anyway.
- **ESLint is a separate `turbo lint` task**; `next.config` sets `eslint.ignoreDuringBuilds: true` so the build doesn't double-lint.
- **`pnpm.onlyBuiltDependencies`** (root) whitelists `esbuild`/`sharp`/`unrs-resolver` because pnpm 10 blocks postinstall scripts by default (esbuild binary is required for tsx). After changing it, run `pnpm rebuild <pkg>`.
- Strict TS includes `noUncheckedIndexedAccess` — array/index access is `T | undefined`; guard accordingly. No `any` (ESLint `no-explicit-any: error`).

## Keeping the boilerplate in sync (rule)

This repo is a **living boilerplate** that other projects are cloned from. Improvements
must be able to flow both ways. The full workflow is in [`docs/BOILERPLATE.md`](docs/BOILERPLATE.md);
the operational rule for Claude:

- **In a derived project** (origin ≠ the boilerplate): when you build something
  **generic and reusable** — a bug fix, a shared helper, an `@repo/*` improvement, a
  config/tooling change not tied to this project's domain — **flag it as backport-worthy
  and offer to upstream it.** Put such work in its own commit prefixed `base:` so it is
  easy to find later (`git log --oneline --grep '^base:'`). Domain/business code stays
  local and uses `app:`.
- **In the boilerplate itself** (this repo): keep every change **generic** (no
  project-specific names, env, or domain logic), add a `CHANGELOG.md` entry, and run
  `pnpm typecheck && pnpm build` before committing.
- Pulling boilerplate updates into a project: `pnpm base:check` (preview) then
  `pnpm base:pull` (merge). New projects must be created via `git clone` (shared history),
  not `cp -R`, or merges won't be clean.
- Heuristic for where code belongs: *if you'd want it in the next project too, it's `base:`.*

## Environment

`DATABASE_URL` (Neon Postgres), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GITHUB_CLIENT_ID/SECRET`, `ALLOWED_ORIGINS`, plus `NEXT_PUBLIC_AUTH_URL`/`NEXT_PUBLIC_API_URL` (web) and `PORT` (api). Templates: `apps/web-template/.env.local.example`, `apps/api-template/.env.example`. The DB client warns (does not throw) when `DATABASE_URL` is missing so builds work without a live DB.
