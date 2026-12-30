# REPOSITORY research record

## Scope

Research was limited to the current consumer checkout:

- `/Users/mabelxian/Prototypes/my-prototype`

Read-only repository evidence was inspected. No dependency install, app command, browser launch, context activation, app mutation, commit, push, or publication was performed.

## Inputs read

- `.agents/context-reviews/documents-20261230-welcome/templates/REPOSITORY.md`
- `.agents/context-reviews/documents-20261230-welcome/templates/SKILL.md`
- `.agents/context-reviews/documents-20261230-welcome/sources.json`
- `.agents/context-reviews/documents-20261230-welcome/restrictions.md`
- `REPLICA-AGENTS.md`
- `AGENTS.md`
- `README.md`
- `package.json`
- `tsconfig.json`
- `vite-aliases.ts`
- `vite.config.ts`
- `vitest.config.ts`
- `prototype-scaffold.config.mjs`
- `scripts/scaffold-prototype.mjs`
- `src/main.tsx`
- `src/app/router.tsx`
- `src/app/root-route.tsx`
- `src/app/create-prototype-history/index.ts`
- `src/app/create-prototype-history/index.test.ts`
- `src/app/router.test.tsx`
- `src/app/not-found-page/index.tsx`
- `src/app/not-found-route-page/index.tsx`
- `src/routes/home/home-route-page/index.tsx`
- `src/routes/home/home-page/index.tsx`
- `src/routes/about/about-route-page/index.tsx`
- `src/routes/about/about-page/index.tsx`
- `src/routes/activity/route.tsx`
- `src/routes/activity/loader.ts`
- `src/routes/activity/activity-route-page/index.tsx`
- `src/routes/activity/activity-page/index.tsx`
- `src/data/seeds/activity.json`
- `accessibility.json`
- `.github/README.md`
- `.github/mcp.json`
- `.agents/skills/create-prototype-from-production/references/local-context/REPOSITORY.md`

## Structure findings

- Minimal is a React/TypeScript/Vite/TanStack app with hash routes.
- Route registration is explicit in `src/app/router.tsx`.
- Route modules own loading and navigation; presentation pages use typed props and do not import the router.
- The existing representative data route is `/activity`, backed synchronously by `src/data/seeds/activity.json`.
- Unknown routes use a shared root `notFoundComponent`; feedback URL behavior is static/configurable.
- Hash/history behavior is implemented in `src/app/create-prototype-history/index.ts`, including native section fragments and route queries.
- Alias support is declared consistently in Vite and TypeScript.
- The repository includes an owned scaffold engine/configuration/template set, rather than relying on a third-party scaffold.

## Command findings

The package scripts establish:

- `npm run dev` — Vite preview loop
- `npm run build` — Vite build
- `npm run preview` — build plus Vite preview
- `npm run scaffold -- ...` — route/scaffold writes
- `npm run format` — Prettier writes
- `npm run format:check` — formatting check
- `npm run typecheck` — no-output TypeScript check
- `npm test` — Vitest run
- `npm run test:production-prototyping` — Node helper tests
- `npm run check:starter` — aggregate formatting/type/app/helper/build check

Node engine constraints require `^24.15.0 || ^26.0.0`. No command was executed, so pass/fail status is not established.

## Lifecycle findings

- Route additions should use the existing scaffold and marker-protected registry.
- Existing pages should follow route-adapter/presentation separation and colocated component files.
- Seed-backed UI is assembled synchronously with no loading/error/retry contract.
- Browser validation is deferred; `.github/mcp.json` provides a Playwright fallback only as repository configuration.
- Publishing and branch policies could not be established: no `.github/replica.json`, no `.github/workflows` directory, and no Git remote were found.
- Git status showed `main` and untracked setup/context-review files only; no implementation changes were made.

## Limitations

- No app command or dependency install was run.
- No build, test, typecheck, lint, or preview result is asserted.
- The external design-system document named in the saved intake was inaccessible because of EACCES and remains unavailable.
- Product, design-system, MCP, package, and token sources not named or explicitly skipped in `sources.json` were not researched.
- Browser and MCP setup remain deferred.
- Publishing workflow, branch patterns, workspace naming, and access could not be verified from this checkout.
- No backend, mutation, persistence, stale-data, retry, or error behavior is inferred beyond the observed static seed implementation.
