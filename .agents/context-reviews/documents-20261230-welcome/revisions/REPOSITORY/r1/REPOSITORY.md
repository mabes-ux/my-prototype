# Repository

## Where UI lives

Minimal is a React 19 + TypeScript + Vite application using TanStack Router. Its app conventions are defined in [`AGENTS.md`](../../AGENTS.md), and the repository overview in [`README.md`](../../README.md). The app has no component library.

- HTML entry: [`src/main.tsx`](../../src/main.tsx) mounts `<StrictMode>` and `<RouterProvider>` from `src/app/router.tsx`.
- Root route and not-found ownership: [`src/app/root-route.tsx`](../../src/app/root-route.tsx) registers an outlet and `NotFoundRoutePage`. The fallback implementation and feedback URL live in [`src/app/not-found-page/index.tsx`](../../src/app/not-found-page/index.tsx); its route adapter is [`src/app/not-found-route-page/index.tsx`](../../src/app/not-found-route-page/index.tsx).
- Route registration: [`src/app/router.tsx`](../../src/app/router.tsx) registers `/`, `/about`, and `/activity`. It also exports `createAppRouter()` and creates a hash-history router with `createPrototypeHistory()`.
- Representative route pattern: [`src/routes/activity/route.tsx`](../../src/routes/activity/route.tsx) owns route metadata, lazy loading, and loader registration. [`src/routes/activity/activity-route-page/index.tsx`](../../src/routes/activity/activity-route-page/index.tsx) is the route adapter and passes loader data to [`src/routes/activity/activity-page/index.tsx`](../../src/routes/activity/activity-page/index.tsx), a presentation page with colocated types and CSS module.
- Existing static routes: `/` is implemented through `home-route-page`/`home-page`, and `/about` through `about-route-page`/`about-page`.
- Hash behavior: [`src/app/create-prototype-history/index.ts`](../../src/app/create-prototype-history/index.ts) parses route fragments beginning with `#/`, preserves outer search parameters and nested section fragments, and writes route changes back as hashes. `/#contents` and `/#/about#team` are distinguished from missing routes as documented in the router tests.
- Shared organization: route modules own loading and navigation; adapters pass typed props to presentation pages that do not import the router. Components use kebab-case directories with `index.tsx`, colocated `types.ts`, and styles as needed. The aliases `@app`, `@routes`, and `@data` are declared in [`vite-aliases.ts`](../../vite-aliases.ts), [`vite.config.ts`](../../vite.config.ts), and `tsconfig.json`.

## Shared packages

The app depends on React 19, React DOM 19, TanStack React Router, and TanStack History. Exact versions are pinned in [`package.json`](../../package.json). Vite supplies the build/dev server and Vitest supplies tests. There is no local component wrapper or design-system package. Native React/HTML and CSS modules are the current presentation primitives.

Import aliases are supported project imports:

- `@app/*` → `src/app/*`
- `@routes/*` → `src/routes/*`
- `@data/*` → `src/data/*`

Within a route or component, relative imports are the documented convention. No installed wrapper is required around TanStack Router imports; route adapters use TanStack `Link`/router APIs directly while presentation pages remain router-independent.

## Data

The activity route is a static, seed-backed example:

- Raw fixture: [`src/data/seeds/activity.json`](../../src/data/seeds/activity.json) contains a title, description, and item records.
- Loader: [`src/routes/activity/loader.ts`](../../src/routes/activity/loader.ts) imports the JSON, types it as `RawSeed`, adds `itemCount`, and exports synchronous `load()` and `assemble()` functions.
- Rendering: `activityRoute` registers the loader, and `ActivityRoutePage` reads `activityRoute.useLoaderData()` and passes it to `ActivityPage`.

This is observed static/offline behavior, not a backend or persistence contract. There is no fetch, mutation, retry, stale-response guard, loading state, or error state in the observed activity implementation. Author-supplied seed JSON is the source of the UI. `src/app/not-found-page` has separate static feedback behavior: it exposes a configurable feedback URL and uses browser history for Back.

## Scaffold and route lifecycle

The route scaffold is a repository-owned command and implementation, not a generic third-party scaffold:

- Entry: `npm run scaffold -- --slug <slug> --name <Name>` from package scripts.
- Configuration: [`prototype-scaffold.config.mjs`](../../prototype-scaffold.config.mjs) defines registry marker locations, reserved pages, route resolution, prototype start-page conversion, collision checks, and seven generated files.
- Engine: [`scripts/scaffold-prototype.mjs`](../../scripts/scaffold-prototype.mjs) validates flags and identifiers, reads the registry, protects collisions and rerun state, normalizes templates to LF, performs one-pass substitutions, and writes generated files.
- Templates: [`scaffold-templates/neutral`](../../scaffold-templates/neutral) contains the seed, loader, route, page, types, CSS, and route-adapter templates.

The scaffold creates `src/data/seeds/<slug>.json`, `src/routes/<slug>/loader.ts`, `src/routes/<slug>/<slug>-page/{index.tsx,types.ts,styles.module.css}`, `src/routes/<slug>/<slug>-route-page/index.tsx`, and `src/routes/<slug>/route.tsx`. It then updates `src/app/router.tsx` through marker blocks. The `route.tsx` retains a single-line `path` and exported `<camel>StartPage` metadata for reruns/collision checks. It converts the prototype start page to `/#<startPage>`. Reserved `/` and `/about` routes and starter slug/camel conflicts are rejected. The scaffold writes files and should not be treated as read-only.

## Commands

The repository requires an installed Node.js version satisfying `engines.node: ^24.15.0 || ^26.0.0`. Exact package and script declarations are in `package.json`.

Read-only or focused checks:

- `npm run typecheck` runs `tsc --noEmit`.
- `npm test` runs Vitest once via `vitest run`.
- `npm run format:check` checks Prettier formatting without applying it.
- `npm run test:production-prototyping` runs the three local Node test files for production-prototyping helpers.

Preview/build commands:

- `npm run dev` starts Vite.
- `npm run build` creates the production build in `dist`.
- `npm run preview` runs the build and then starts `vite preview`.
- `npm run check:starter` runs format check, typecheck, app tests, production-prototyping helper tests, and build. It is the repository's aggregate check and performs no dependency install, but the build writes `dist`.
- `npm run format` applies Prettier to the checkout.
- `npm run scaffold -- ...` writes route and seed files and updates the router registry.

No dependency install or app command was run for this repository research. Therefore, command existence is documented, but pass/fail status remains unverified.

Testing is configured in [`vitest.config.ts`](../../vitest.config.ts) with jsdom and the same source aliases. Focused tests are colocated with router/history behavior:

- [`src/app/router.test.tsx`](../../src/app/router.test.tsx) covers start/about navigation, activity seed loading, section fragments, unknown routes, feedback URLs, and history-back behavior.
- [`src/app/create-prototype-history/index.test.ts`](../../src/app/create-prototype-history/index.test.ts) covers hash parsing, route/search/section combinations, and hash navigation.

Vite is configured in `vite.config.ts` with React and a preview-registration plugin. A local registration script is preferred; it falls back to a shared `../shared/scripts/register-preview-server.mts` when the local script is absent and a catalog exists. This is a preview-integration detail, not a separate route definition.

## Browser and validation context

Rendered route checks should use the repository's hash URLs and verify that route navigation and reload behavior remain correct. The local routes of interest are `/`, `#/about`, and `#/activity`, plus nested fragments and unknown routes.

The repository ships [`accessibility.json`](../../accessibility.json), listing `/`, `/#/about`, and `/#/activity` for Replica's own CI scan. Its README says the copied prototype does not use this file and that the starter workflow runs no accessibility scan. Browser setup is not active in this research run.

[`REPLICA-AGENTS.md`](../../REPLICA-AGENTS.md) owns preview/canvas, browser, publishing, commit, and push approvals. [`.github/mcp.json`](../../.github/mcp.json) declares an official Playwright MCP fallback, but repository restrictions defer browser setup and this research did not discover or start a browser.

## Constraints and git lifecycle

- Follow [`REPLICA-AGENTS.md`](../../REPLICA-AGENTS.md) and [`AGENTS.md`](../../AGENTS.md); they preserve app conventions and require separate authorization for installs, commits, pushes, publishing, infrastructure, and destructive operations.
- The repository research scope is read-only. It forbids app changes, dependency installs, activation, credentials/secrets inspection, symlinks outside the checkout, private-repository access, commits, pushes, and publishing.
- The setup source registry has no live/approved product or design-system sources. The design-system documentation path was inaccessible (EACCES), and it must remain unavailable unless separately authorized. No active `.agents/context` root exists; [`REPLICA-AGENTS.md`](../../REPLICA-AGENTS.md) should not infer absent product context as approval.
- Static and seed data are the only observed data sources. No privacy, compliance, production persistence, or backend guarantees should be inferred.
- No `.github/replica.json` or `.github/workflows` publishing workflow file was found. No Git remote was configured. The publishing workflow, selected workflow `push` branch patterns, and workspace branch rules therefore cannot be verified; they are unknown, not defaulted to `proto/**` or the default branch.
- The checkout is on `main` and is not linked to a configured remote. Git status showed the context-review/setup files as untracked; no task implementation changes were made.

## Handoff evidence and output

Canonical implementation evidence is in `src/`, scripts and route/scaffold configuration are in `scripts/` and `prototype-scaffold.config.mjs`, and seed evidence is in `src/data/seeds/`. Tests are colocated beside router/history behavior. Repository-level setup and preview conventions are in `README.md`, `AGENTS.md`, `REPLICA-AGENTS.md`, and `.github/README.md`.

The existing [`REPLICA-AGENTS.md`](../../REPLICA-AGENTS.md) publishing guide should be used for shared preview and publish approvals rather than copied into repository authoring guidance. The default repository research establishes structure, commands, conventions, and lifecycle only. It does not establish a handoff recipient, target repository, transfer approval, or passing validation.

## Exceptions and known gaps

- `README.md` and `AGENTS.md` define active starter conventions, while `.agents/skills/create-prototype-from-production/references/local-context/REPOSITORY.md` is a Minimal default context document. It is fallback context, not fresh evidence or active approved context.
- The repository's browser fallback configuration is present, but browser setup and concrete required checks were explicitly deferred. MCP configuration is documented, not proof of browser readiness or a successful check.
- Publishing status is unknown because no Replica configuration/workflow and no remote can be inspected in this checkout.
- Design-system evidence is unavailable under the saved Welcome restrictions. This document reports no design-system policy and does not replace [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md).
- Product behavior and seed policy remain starter examples unless separate approved context exists. See [`PRODUCT-DESIGN.md`](./PRODUCT-DESIGN.md) and [`SEED-DATA.md`](./SEED-DATA.md), rather than inferring policy from the included fixture.
