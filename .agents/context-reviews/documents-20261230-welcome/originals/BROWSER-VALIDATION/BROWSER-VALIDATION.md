# Browser validation

## Target and readiness

Use the exact URL reported by Vite or Replica preview registration. Do not guess a port, route from another worktree, or synthesize a deployment URL. Minimal uses hash-based TanStack Router routes, so preserve the deployment base, path, query, and hash in full.

- Development command: `npm run dev` (declared in `package.json`; invokes Vite).
- Production-style preview command: `npm run preview` (builds, then invokes `vite preview`).
- Node prerequisite: `^24.15.0 || ^26.0.0`, from `package.json`.
- Source of the actual local URL: Vite's printed listener URL or the repository preview-registration plugin. The plugin in `scripts/register-preview-server.mts` registers loopback-only preview metadata under `.replica/preview-v1/` and serves `/__replica/preview/v1` only from loopback.
- Known route shapes: `/` as `/#/`, `/about` as `/#/about`, and `/activity` as `/#/activity`. Other TanStack routes are unknown prototype routes and may render the not-found page. Nested route section fragments may be appended, for example `/#/about#team`.
- Readiness evidence: the authorized route is the URL, the rendered page is the expected route and content, visible fonts and images have loaded, and a blank root or error boundary is not a successful render. Printed server startup or an HTTP response alone is insufficient.

Routine local preview startup is authorized for an implementation or rendered-validation request, but this setup/research run is read-only and did not start a preview. No URL or runtime readiness was established during research.

## Canvas host and identifiers

Use the separate Copilot browser canvas for agent-driven rendered checks when it is available. The Replica prototype canvas remains the preview and publishing surface. Do not replace it with a fallback merely to inspect the preview.

The current host inventory available to this research run did not expose a usable built-in browser canvas. Its listed canvas inventory contained no browser-canvas capability. Therefore, this document must not claim that browser rendering, interaction, screenshot, resize, keyboard, focus, accessibility-tree, or performance checks are available now.

Discover runtime canvas schemas before use. Keep the `canvasId`/canvas type and caller-chosen `instanceId` panel handle separate. Reuse a same-provider schema and handle within the session until provider reload/reconnect, schema mismatch, or an explicit capability refresh invalidates it. A timeout alone does not invalidate the schema. Read required identifiers from the actual runtime; never derive a page ID from `instanceId`, the URL, or repository scripts.

If a browser canvas becomes available, open it once, read the fresh rendered structure, verify the target route and expected content, then perform only authorized interactions using observed elements. Refocus and retry a read once after checking readiness if the same schema and required identifiers remain valid. Do not loop or open duplicate panels.

## Configured Playwright MCP fallback

The repository contains `.github/mcp.json`, which declares a local pinned Playwright MCP server:

- Package: `@playwright/mcp@0.0.82`
- Launch shape: `npx -y`, `--isolated`, `--no-webmcp`
- Intended fallback: configured repository-local MCP only for an authorized check when the canvas is unavailable for that affected assertion.

This is configuration, not proof of server discovery, browser-engine availability, or browser readiness. Repository setup/docs require repository trust and a fresh session before discovery. The MCP server must start as a fresh agent-owned isolated browser with no inherited tabs, profiles, cookies, storage, CDP attachment, or authentication. An authentication wall is a blocker, not permission to automate sign-in or bypass access.

No concrete browser gap was established for this setup run, and no MCP or CLI setup is authorized. Do not start MCP, download packages, install browser engines, alter pins, or discover or launch a browser while doing context-only research. Future setup or validation must obtain separate approval before any installation or browser setup.

For a future authorized affected-check handoff, discover current MCP tools and schemas at task time; never freeze remembered tool names or element refs. Use only the exact authorized URL and route. If MCP is unavailable or trust/fresh-session discovery fails, report the actual blocker and leave the affected assertions unverified.

## Existing CLI adapter

No existing repository-declared `agent-browser` executable or package script is present. `package.json` has no CLI browser package or script, and no repository-local executable was researched as installed.

Do not assume `npx agent-browser`, a package download, or a missing browser engine. The optional CLI is only for an explicit CLI-only request or a named capability that neither the canvas nor configured Playwright MCP can supply. It requires a separately authorized setup and must use a run-owned isolated unauthenticated session unless a permitted existing profile reference is documented. Context research did not execute `--help`, `--version`, or any browser command.

## Sessions, safe state and artifacts

Use read-only browser checks unless the requested task explicitly defines and authorizes a safe mutation state. Minimal has no active product or design-system guidance establishing side-effect policy beyond the repository files. No mutations, external submissions, authentication changes, cookies, storage, destructive actions, or real user data are authorized for setup or ordinary context research.

For Playwright MCP or a separately approved CLI, use a new run-owned isolated session. Never inherit existing authentication, inspect browser-profile files, copy credentials or cookies, read storage, attach by CDP, or close user-owned tabs. Unknown profile or authentication permissions block dependent checks.

Captures or screenshots are allowed only for evidence supporting an authorized assertion and only in approved, run-owned artifact destinations with redaction. No screenshot destination or publishing authorization is established here. Browser access does not authorize publishing evidence or changing Hub, review, issue, or application state.

## Measurements and evidence limits

No browser measurement was performed, and no result can be inferred from source inspection or server configuration.

- Route and rendered-content checks require a live browser and remain unverified.
- Read-only interaction checks require observed elements and an available browser canvas or authorized fallback.
- Viewport and overflow checks require actual rendered resizes; source CSS and server startup do not establish them.
- Keyboard and focus checks require trusted keyboard input and a focus diagnostic. DOM text or a snapshot is insufficient.
- Accessibility-tree output is not a screen-reader test or WCAG conformance proof.
- Contrast, visual fidelity, persistence, performance, and animation behavior require applicable runtime measurements and separate applicable context.
- Screenshot evidence is visual evidence only, not proof of interaction or cross-browser behavior.

An overall validation pass requires every applicable requested assertion to be verified. Missing runtime, missing evidence, or source-only findings mean unverified or incomplete, never pass.

## Recovery and cleanup

Follow one bounded same-panel recovery attempt: after checking the declared route/readiness signal, refocus the owned instance and retry the inspection once only if the required runtime identifiers and schema remain valid. Do not restart a healthy server because a canvas timed out, and do not replay a state-changing action whose outcome may already have occurred. Inspect resulting state first.

Use the configured isolated Playwright MCP handoff only for the exact affected assertions if the canvas is absent or unreadable after bounded recovery. A separate MCP browser starts with a fresh read of the exact authorized route; it does not assume shared canvas state.

No browser or server was started during context research. Close only resources opened by an authorized run. Preserve user-owned previews, tabs, sessions, and unrelated resources. Report cleanup failures rather than killing shared processes or deleting shared state.
