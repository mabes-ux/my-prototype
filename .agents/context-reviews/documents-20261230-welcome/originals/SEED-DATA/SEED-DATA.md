# SEED-DATA.md

## Research status

- **Repository evidence:** reviewed for the current checkout.
- **Product evidence:** skipped; no product source was authorized or registered.
- **Domain meaning:** unknown. The app is a Minimal starter and the existing activity seed is a placeholder, not evidence of a real product domain.
- **Design-system evidence:** not required for data-only research.
- **Activation:** none; this document is a research output, not active context.

Do not treat the existing item titles, summaries, route name, or “Activity” label as approved domain policy. They are starter scaffolding and explicitly instruct consumers to replace them.

## Scenario meaning and relationships

### Known repository contract

The repository defines the activity view as a small collection:

- a page-level `title` and `description`;
- an `items` array;
- each item has string `id`, `title`, and `summary` fields;
- the page renders each item in list order and shows `itemCount`, derived from `items.length`.

Evidence: `src/routes/activity/loader.ts`, `src/routes/activity/activity-page/index.tsx`, and `src/data/seeds/activity.json`.

The only current relationship is structural: every item belongs to the top-level `items` collection. The repository defines no parent/child entity, ownership, category, status, event, account, chronology, or other domain relationship.

### Unknown domain scenarios

The actual product domain is unknown because product sources were explicitly skipped. Therefore:

- “Activity” has no confirmed domain meaning.
- item semantics, item uniqueness, ordering rules, and referential constraints are unknown.
- believable relationship sets must not be invented for an unspecified domain.

Until domain evidence is supplied, fixture additions should preserve only the repository structure and use clearly synthetic, non-private placeholder data.

### Collection cases supported by the existing implementation

These are implementation cases, not claimed product requirements:

| Case | Expected current behavior |
| --- | --- |
| No items (`items: []`) | `itemCount` is `0`; the page renders an empty list. There is no empty-state UI beyond the heading and count. |
| One item | The page renders one `<li>` and reports `1 total`. The starter currently demonstrates this shape. |
| Multiple items | The page renders all items in array order and reports the array length. |
| Duplicate item IDs | React receives duplicate list keys; the repository does not impose uniqueness. This is invalid fixture practice, not supported identity behavior. |
| Missing/extra fields | TypeScript describes the intended shape, but runtime validation is absent. Missing fields may render blank or fail type assumptions. Extra fields are ignored by the page and spread through the view model. |
| Malformed JSON or wrong root shape | No explicit loader recovery exists; failure occurs before the page can render. |

A valid empty collection is an empty `items` array. It must not be represented as a fabricated item or hidden sample record. Failure cases such as malformed JSON, a non-array `items` value, or missing fields are different from an intentional empty collection.

### Authoring policy

- Preserve the raw seed shape: `title`, `description`, and `items`.
- Use unique, deterministic `id` values for synthetic items while no real identity rule is known.
- Keep titles and summaries concise and plainly synthetic; do not use personal data, credentials, real account details, or private payloads.
- Do not invent counts, dates, status transitions, dependencies, or relationships that the implementation does not require.
- Preserve unrelated records when modifying seed data; replace or append the starter record only when a prototype task authorizes it.

## Canonical inputs

### Target route

- Prototype route: `/activity`
- Exported start page: `/activity`
- Hash-based preview: `/#/activity`

Evidence: `src/routes/activity/route.tsx` and `src/app/router.tsx`.

### Canonical raw fixture

- Canonical seed: `src/data/seeds/activity.json`
- Format: JSON
- Raw contract:

```json
{
  "title": "string",
  "description": "string",
  "items": [
    {
      "id": "string",
      "title": "string",
      "summary": "string"
    }
  ]
}
```

The seed is the authored input. It is imported directly by `src/routes/activity/loader.ts`.

### Scaffold source

The scaffold engine creates the same seed shape for new routes:

- configuration: `prototype-scaffold.config.mjs`
- seed template: `scaffold-templates/neutral/seed.json`
- loader template: `scaffold-templates/neutral/loader.ts`
- page template: `scaffold-templates/neutral/Page.tsx`

For a route created by the scaffolder, the canonical fixture is `src/data/seeds/<slug>.json`. The starter currently has no general registry of seed sources beyond route-local imports. Do not introduce a new layout or registry from this document.

### Scenario selection

No alternate seed file or scenario selector exists in the reviewed repository. To change the prototype fixture, edit the canonical JSON seed directly or add supported route/scenario machinery only in an explicitly authorized implementation task. Existing unrelated routes and records must remain untouched.

## Assembly and source reporting

The existing `load()` function is the raw-data-to-view boundary:

1. `src/routes/activity/loader.ts` imports `src/data/seeds/activity.json`.
2. TypeScript defines `RawSeed` and `SeedItem` shapes.
3. `assemble(raw)` creates `ViewModel` by spreading the raw seed and adding `itemCount: raw.items.length`.
4. The TanStack route loader calls `load()`.
5. `activity-route-page/index.tsx` passes the loader result to `activity-page/index.tsx`.

Derived `itemCount` belongs in memory and must not be written back into `activity.json`. Raw fixtures contain only authored inputs.

No live or seed mode switch, source-reporting label, persistence contract, or failed-request behavior is implemented in the reviewed activity feature. No live adapter should be added to a static seed consumer on the basis of this document. A live source, if later requested, needs its own separate contract and must not fabricate success or overwrite raw seed behavior.

## Integrity and scenario checks

### Existing shape evidence

- `RawSeed` and `SeedItem` provide compile-time documentation and a cast of the imported JSON:
  `const rawSeed: RawSeed = seed`
- `assemble(raw)` derives counts but performs no validation.
- There is no runtime check for JSON parsing, root shape, array length, unique IDs, or required strings.
- No activity-specific test file was found.

The only exact repository integrity checks found are route and scaffold collision tests in `src/app/router.test.tsx` and scaffold scripts. They do not validate activity fixture values or relationships.

### Available validation commands

Declared in `package.json`:

- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run format:check`
- `npm run check:starter`

These commands are declared but were not executed as part of this research. Research also found no activity seed-specific test command.

### Preview and lifecycle

The route is loaded by TanStack on navigation and can be previewed at `/#/activity`. No separate approval, seed-generation lifecycle, or preview gate is defined in the activity feature. The repository README describes route previews generally, but it is not evidence of fixture-specific lifecycle ownership.

### Gaps

- Domain owner: unknown.
- Real scenario names and terminology: unknown.
- Valid item relationships and uniqueness rules: unknown.
- Required non-empty or non-empty-item policy: unknown.
- Real empty state copy or behavior: unknown.
- Live-versus-static mode: not implemented.
- Runtime validation: missing.
- Activity-specific integrity tests: missing.
- Product-derived fixture examples: unavailable because product sources were skipped.

