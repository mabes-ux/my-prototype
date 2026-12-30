# Product Design

## Research status

No approved product intake or product-policy sources were supplied. The
`product` intake is explicitly skipped, and the source registry contains no
evidence sources. No repository build, placeholder copy, or seed record
establishes an approved product requirement.

The rules below distinguish:

- **Code-inspected current behavior:** directly observable starter behavior.
- **Limitations:** product decisions that remain unresolved.
- **`proposed-default`:** a bounded, non-approved authoring proposal from the
  research template.

Approval of a proposal does not establish authority, persistence,
reversibility, authorization, retention, or production readiness.

## Product principles

### Code-inspected findings

- Minimal is a starter prototype with a start page, an example about page, and
  a seed-backed activity route.
- The home and about pages are explicitly placeholders:
  "Replace it with your prototype's landing screen" and "Replace it with your
  own."
- The activity seed explicitly says its title, description, and item records are
  replacement input.
- The app has no component library and routes are owned by TanStack Route modules.

These observations describe the current build, not approved users, problems,
tasks, priorities, or canonical product decisions.

### Decisions still needed

- Intended users and primary jobs to be done.
- Core task and information priorities.
- Canonical source of approved concept decisions.
- Which starter pages, if any, are retained after replacement.
- Any product principle that resolves tradeoffs not specified below.

## Layout

### Code-inspected current behavior

- The home and about pages render in `<main>` elements.
- The activity page uses a header plus a seeded-item section.
- The activity region is constrained to
  `width: min(100% - 2rem, 64rem)`, centered, with `2rem` block padding.
- The starter does not demonstrate a persistent application shell, sidebar,
  comparison layout, or responsive breakpoint matrix.

This is implementation evidence only. It does not establish a product layout
policy or acceptable-width requirement.

**proposed-default — applicable to task or detail pages**

> For a task page, keep its title and primary action together, group related
> content, and stack secondary regions on narrow screens. Confirm actual
> breakpoints from the active design system.

## Supported conditions

No approved browser, assistive-technology, language, theme, or device support
matrix was supplied. A design-system document is declared but inaccessible
because of `EACCES`, and no MCP or local design-system source is available.
Supported conditions therefore remain undecided.

Product preferences do not waive applicable accessibility requirements.

## Prototype fidelity and concept evidence

The current build is demonstrably a starter, not evidence of a production
concept:

- Routes and placeholder copy exist.
- `/activity` is synchronous and seed-backed.
- The seed loader derives only an item count; it does not call an API or mutate
  data.
- The not-found page is a prototype fallback with Back and start-page behavior.
- The existing build does not communicate persisted outcomes, real-data
  access, or mutation authorization.

Missing evidence is not evidence against a future concept, but it is not proof
of fidelity or production readiness. No canonical concept decision or acceptance
evidence is available.

**Decisions still needed**

- Approved reference and fidelity policy, if any.
- Whether shown interactions are simulated or persisted.
- The distinction between intended, code-inspected, and demonstrated behavior.
- Observable acceptance outcomes for any requested concept.

## Safe validation scenarios

No approved test scenarios or interaction limits were supplied. The seed-backed
activity route can be used only for ordinary read/render inspection unless a
user separately authorizes another action. Unknown routes currently show a
prototype not-built fallback; the fallback can offer a Back action or return to
start.

Unknown destructive or externally visible actions are not authorized. The
starter's `Give feedback` link is external and must not be activated for
automated or speculative validation because no external-action approval was
provided.

Tool/session and artifact handling belongs in the separate browser-validation
guidance and is not established here.

## Navigation

### Code-inspected current behavior

- Hash routes include `/`, `/about`, and `/activity`.
- The home page links to `/about`; the about page links back to `/`.
- Unknown routes use the root router's not-found component.
- Back in the not-found page uses browser history.
- Directly opened unknown routes show a start link when feedback is disabled.
- A nested route can include a section fragment, as documented in `README.md`.

This proves route behavior, not unsaved-edit policy or a complete location shell.

**proposed-default — applicable to detail or settings pages**

> For a detail or settings page, show its current location and a clear return
> path. Use links for destinations and buttons for actions. If edits are dirty,
> ask before discarding them, without claiming they are persisted.

### Decisions still needed

- Required location cues and persistent navigation.
- Back behavior for normal detail pages.
- Tab semantics and unsaved-edit handling.

## Forms and validation

No form save boundary or validation behavior exists in the inspected starter
routes.

**proposed-default — applicable only if a future multi-field settings form has
no established save model**

> For a multi-field settings form without an established save model, propose one
> explicit Save action. Validate before submission, associate actionable errors
> with fields, show pending progress, prevent duplicate submission, and retain
> input on failure with retry. Report success only after the save operation
> confirms it.

No persistence API or save model is established.

## Loading, empty, and degraded states

### Code-inspected current behavior

- The activity route loads local JSON synchronously and derives a count.
- There is no explicit loading, refresh, no-match, partial-data, unavailable,
  or request-failure state in the representative activity page.
- The seed can contain an empty `items` array, but no empty-state presentation is
  implemented.
- The not-found state covers an unbuilt route.

**proposed-default — applicable to future data-backed regions**

> For data-backed regions, distinguish initial loading, refresh, true empty
> data, no matches and request failure. Keep relevant input and previously
> shown data during retry when safe, label stale data, and never present
> failure as a successful empty state.

## Messaging

No scoped status, success, error, or recovery messaging behavior is established
in the representative starter pages.

**proposed-default — applicable to future field or region failures**

> Place errors near the affected field or region and keep a recovery action
> discoverable. In a failed dialog action, keep the dialog and input available
> for correction or retry rather than closing it or announcing success.

## Progressive disclosure

No disclosure pattern or optional/essential content policy is established in
the starter. Meaningful labels and visible disclosure state would need a
supported design-system and product decision.

**proposed-default — applicable to optional detail**

> Hide optional detail, not essential actions, errors or consequences. Give
> disclosure controls a clear label and expose whether the content is expanded.

## Feature onboarding

No feature onboarding, help affordance, dismissal policy, frequency, tracking,
or persistence behavior is established.

**proposed-default — applicable to unfamiliar tasks**

> Prefer short contextual help at the unfamiliar task over blocking onboarding.
> Allow dismissal. Leave repeat frequency, tracking and persistence undecided
> until product policy is supplied.

## Data visualization

The activity page is a text-and-list example, not a chart implementation. No
comparison task, unit, time range, missing-data treatment, or data alternative
is established.

**proposed-default — applicable if data visualization is introduced**

> Choose a visualization for the user's comparison task, label units and time
> range, distinguish missing data from zero and provide a readable data
> alternative. Confirm the supported chart implementation before choosing a
> library.

## Scenario patterns

### Copy

No copy scenario exists in the current representative build.

**proposed-default — applicable if copy is introduced**

> Label the copy action with its target. Announce success only after the
> clipboard operation succeeds. On failure, show selectable text and
> manual-copy instructions instead of assuming clipboard permission.

### Delete

No delete action or destructive target exists in the representative build.
Authority, reversibility, retention, confirmation, focus, and permanence remain
unresolved.

**proposed-default — applicable to a future consequential action**

> Before a destructive action, identify its target and affected scope. Keep
> permissions, reversibility, retention and permanence unresolved without
> evidence. For a consequential action, propose confirmation naming the target,
> keep failures visible with retry, and move focus to a sensible surviving
> location only after confirmed success. Do not promise undo.

### Filter

No filter implementation exists in the starter.

**proposed-default — applicable to future filtered collections**

> Show which filters are applied and provide a clear reset. Distinguish no
> matching results from request failure and preserve the chosen filters during
> retry. Confirm URL persistence rather than assuming it.

### Search

No search implementation exists in the starter.

**proposed-default — applicable to future search**

> Make query scope and submission behavior explicit. Distinguish pending, no
> results and failed search, retain the query for retry, and prevent older
> responses from replacing results for a newer query. Confirm available request
> helpers before implementation.

