# SEED-DATA Research Record

## Scope

This record covers the repository-owned evidence used to draft
`../originals/SEED-DATA/SEED-DATA.md`. Product sources were skipped in
`../sources.json`; the document therefore marks domain meaning as unknown.

No app files or active context files were changed.

## Inputs read

1. `.agents/context-reviews/documents-20261230-welcome/templates/SEED-DATA.md`
2. `.agents/context-reviews/documents-20261230-welcome/templates/SKILL.md`
3. `.agents/context-reviews/documents-20261230-welcome/sources.json`
4. `.agents/context-reviews/documents-20261230-welcome/restrictions.md`
5. `AGENTS.md`
6. `README.md`
7. `package.json`
8. `prototype-scaffold.config.mjs`
9. `src/data/seeds/activity.json`
10. `src/routes/activity/loader.ts`
11. `src/routes/activity/route.tsx`
12. `src/routes/activity/activity-route-page/index.tsx`
13. `src/routes/activity/activity-page/index.tsx`
14. `src/routes/activity/activity-page/types.ts`
15. `src/app/router.tsx`
16. `scaffold-templates/neutral/seed.json`
17. `scaffold-templates/neutral/loader.ts`
18. `scaffold-templates/neutral/Page.tsx`

Paths 1–4 are relative to the context-review directory; paths 5–18 are relative
to the repository root.

## Repository findings

### Canonical data

The activity route reads `src/data/seeds/activity.json` directly from
`src/routes/activity/loader.ts`. The raw shape is:

- `title: string`
- `description: string`
- `items: SeedItem[]`
- `SeedItem`: `id: string`, `title: string`, `summary: string`

The current JSON seed contains only a placeholder item whose title and summary
say to replace the starter input. It does not establish a real domain.

### Assembly

`assemble(raw)` copies the raw seed and derives `itemCount` as
`raw.items.length`. `load()` passes the imported seed through `assemble()`.
The route loader supplies the view model to the page.

Derived data is kept in memory. The raw JSON is not updated with `itemCount`.

### Supported implementation cases

The implementation naturally handles an array of items and supports:

- empty arrays;
- a single item;
- multiple items;
- array-order rendering;
- a derived zero or positive count.

The implementation does not provide runtime validation or an empty-state
component. Duplicate IDs are not rejected and can produce duplicate React keys.

### Relationships

No cross-record relationship or reference appears in the seed or loader. The
only implemented relationship is collection membership in `items`.

No identity uniqueness rule beyond authored fixture practice can be inferred.
No product domain identity, parent entity, status, category, or chronology is
researchable from the repository evidence.

### Existing checks

No activity-specific test, schema, or JSON validator was found. TypeScript types
exist, but the imported JSON is cast without runtime validation. Repository
scripts declare typecheck, test, build, format check, and starter-wide checks;
none was run during this research.

The route is hash-based and available at `/#/activity` from the current router
registration.

## Source limitations

- Product source: explicitly skipped.
- External design-system documentation: unavailable due to EACCES in the setup
  record and not needed for this data-only document.
- The repository source is a Minimal starter; it does not supply approved domain
  meaning.
- Placeholder text in seed and scaffold files is starter instruction, not
  sample-domain evidence.
- No live data mode is present in the activity feature.

## Decisions

- Marked domain meaning and relationships unknown rather than inferring them.
- Documented the repository’s actual raw shape and assembly boundary.
- Identified empty, single, multiple, duplicate-ID, malformed, and missing-field
  cases without upgrading implementation behavior into product policy.
- Listed declared validation commands but did not claim they pass.
- Did not add alternate seeds, live adapters, validation frameworks, UI behavior,
  or application changes.
