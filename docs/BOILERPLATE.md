# Working with the boilerplate

This repo is a **living boilerplate**. Improvements discovered while building real
apps should flow **back** into it, and boilerplate updates should flow **into** the
derived projects. This document describes the workflow that makes that two-way sync
cheap and repeatable.

The key enabler: derived projects share git history with the boilerplate, so a plain
`git merge` works. That means **start new projects with `git clone`, not `cp -R`.**

---

## 1. Start a new project (so sync works later)

```bash
# Clone the boilerplate, keep its history, repoint the remotes.
git clone git@github.com:masterxxo/fullstack-boilerplate.git my-app
cd my-app

git remote rename origin template                 # boilerplate stays as 'template'
git remote add origin git@github.com:you/my-app.git
git push -u origin main

pnpm install
```

Now `origin` is your project and `template` is the boilerplate. Then customise:
rename `apps/web-template` / `apps/api-template`, set up `.env`, run migrations.

> If you already created a project with `cp -R` (no shared history), you can still
> adopt the flow — `pnpm base:pull` falls back to `--allow-unrelated-histories`, but
> the first merge will be noisier. Cloning is strongly preferred.

---

## 2. Pull boilerplate updates INTO a project

From inside a derived project:

```bash
pnpm base:check     # fetch the boilerplate and list incoming commits (no changes)
pnpm base:pull      # merge the boilerplate's main into your current branch
```

`base:check` is safe to run anytime (read-only). `base:pull` requires a clean working
tree, adds the `template` remote automatically, merges, and tells you to re-run
`pnpm install && pnpm typecheck && pnpm build`. Resolve conflicts as usual; conflicts
will mostly be in the `packages/*` you both touched.

Review [`CHANGELOG.md`](../CHANGELOG.md) after `base:check` to see what changed.

---

## 3. Backport improvements FROM a project TO the boilerplate

When you build something **generic** in a project (a fix or feature not tied to that
project's domain), send it upstream.

1. **Isolate it in its own commit** and tag it with the `base:` prefix (see conventions).
   This keeps backport-worthy work easy to find: `git log --oneline --grep '^base:'`.
2. **Apply it to the boilerplate.** Two ways:

   ```bash
   # A) cherry-pick across repos via patches (no shared object access needed)
   git format-patch -1 <commit-sha> -o /tmp/base-patch
   cd ../fullstack-boilerplate
   git checkout -b backport/<short-name>
   git am /tmp/base-patch/*.patch

   # B) or just re-implement the change directly in a boilerplate clone
   ```
3. Keep the change **generic** (no project-specific names, env, or domain logic),
   add a `CHANGELOG.md` entry, run `pnpm typecheck && pnpm build`, open a PR.

---

## 4. Commit convention

Use a scope prefix so changes are filterable:

| Prefix   | Meaning                                                        |
| -------- | ------------------------------------------------------------- |
| `base:`  | Generic, **backport-worthy** change (belongs in the boilerplate) |
| `app:`   | Project-specific change (stays in the project)                |
| `chore:` | Tooling/deps/CI                                               |

Example: `base: add rate-limit middleware to api error pipeline`.

---

## 5. What belongs in the boilerplate vs a project

**Belongs in the boilerplate** — anything reusable across projects:
shared packages (`db`/`auth`/`shared`/`ui`), config (`tsconfig`/`eslint`/`turbo`),
cross-cutting patterns (error handling, validation helpers, auth wiring), and the
*shape* of the app templates.

**Stays in the project** — domain schema/tables, business logic, project-specific
routes/pages, branding, env values, and anything named after the product.

Rule of thumb: if you'd want it in the **next** project too, it's `base:`.
