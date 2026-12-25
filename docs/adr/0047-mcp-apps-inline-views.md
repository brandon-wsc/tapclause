# 0047 — MCP Apps inline views (`score-view` and `card-view`)

- **Date:** 2026-12-24

## Context

TapClause runs behind personal agents as a remote MCP server. Without inline views, a person only sees the caller's prose summary — TapClause's brand, per-record `last_verified_at` dates, issuer `source_url` links, annual-fee waiver policies, and unresolved exclusions often get paraphrased away, and the person has no direct path to report an outdated figure.

The MCP Apps extension (`io.modelcontextprotocol/ui`, SEP-1865) lets an MCP server attach a `ui://` HTML resource to a tool via `_meta.ui.resourceUri`. Hosts that support the extension render the HTML in a sandboxed iframe fed by the tool's `structuredContent`; hosts that do not ignore `_meta.ui` and consume `content` and `structuredContent` unchanged.

User conversations with TapClause end at two distinct surfaces: spend scoring (`score_candidates`) and card inspection/discovery (`get_card` and `search_cards`). Every other read tool is an intermediate lookup, clause fan-out, or Markdown guide where an inline iframe would add thread noise without matching value.

Four existing decisions constrain the design:

- [ADR 0001](./0001-product-shape.md): facts only, no ranking or "best card" label, no standalone consumer calculator app, and no personal data.
- [ADR 0002](./0002-maintenance-surface.md): `/maintainer` is a headless agent surface; UI belongs only on the public `/mcp` surface.
- [ADR 0003](./0003-facts-language.md): fact fields stay English-canonical; translation is not done at query time.
- [ADR 0016](./0016-usage-counters.md): server-side usage counters stay coarse, privacy-preserving, and closed-enum.

## Decision

1. **Lock the public MCP Apps surface to two inline views on `/mcp` only.**
   - Advertise `capabilities.extensions["io.modelcontextprotocol/ui"]: {}` on the public `/mcp` server (`buildServer`), emitted in both `initialize` and `server/discover`.
   - Register two self-contained HTML resources (`text/html;profile=mcp-app`) on the public `/mcp` server (`buildServer`):
     - `ui://tapclause/score-view`, attached to `score_candidates`.
     - `ui://tapclause/card-view`, attached to `get_card` and `search_cards`.
   - Attach `_meta: { ui: { resourceUri }, "ui/resourceUri": resourceUri }` on those three tools (emitting both nested and legacy flat keys, matching `@modelcontextprotocol/ext-apps`) without changing their input schemas, `content`, or `structuredContent` contracts.
   - The `/maintainer` server does not advertise `io.modelcontextprotocol/ui` and registers neither `_meta.ui` nor `ui://` resources.
   - All other tools (`resolve_alias`, `list_tags`, `lookup_rates`, `get_term`, `search_terms`, `get_guide`, `report_issue`) stay headless so intermediate lookups, term fan-outs, and prose guides do not clutter the conversation.

2. **`ui://tapclause/score-view` — receipt trust card for spend scoring.**
   - Renders eligible candidates in exact server order (`card_id`, `rate_id`) with no search/sort toolbar, no default ranking, and no winner badge ([ADR 0001](./0001-product-shape.md)).
   - Collapses rows with `failed_terms` into a bottom disclosure ("N rates did not meet conditions").
   - Keeps internal identifiers (`rate_id`, `term_id`, raw `exclusive_group` slugs) out of the main layout; surfaces only actionable condition pills (`unchecked`, `applied`, and `failed` inside the collapsed disclosure) with human-readable kind labels, plus a clean non-stackable indicator for shared `exclusive_group` rates.
   - Clicking a condition pill invokes `get_term` via `app.callServerTool` to expand the clause text and issuer `source_url` inline; the expanded clause drawer also offers a direct "Report this clause" action pre-targeted to `term_id`.
   - Footer "Report outdated" opens an inline panel (using `<button type="button">`, never `<form>` submit, because MCP Apps iframes omit `allow-forms`) to submit `report_issue` for a selected rate.

3. **`ui://tapclause/card-view` — card fact sheet and discovery list for `get_card` and `search_cards`.**
   - Layout follows **result count**, not tool name: a single-card result (`get_card`, or `search_cards` returning one card) expands directly as a full Card Fact Sheet; multi-card results render as a collapsed accordion list (card name, issuer/network, annual-fee summary, active rate count) that expands on click.
   - When `search_cards` runs with `detail: "candidates"` (pointer-only payload carrying `card_id` and `matched_evidence` with `provenance: "no-facts"`), the view renders a compact candidate list and lazily calls `get_card` via `app.callServerTool` when the person expands a card.
   - Preserves exact server order for `search_cards` while hiding raw `similarity` scores and omitting rank badges (`#1`, `% match`), honoring [ADR 0001](./0001-product-shape.md) and [ADR 0024](./0024-card-discovery.md). `matched_evidence.matched_term_ids` renders as a compact clickable trigger (`Matched terms (N)`) that lazily calls `get_term`.
   - Each rate row displays its rate figure, tags, non-stackable badge, issuer verification link, and a compact `N terms` toggle that lazily calls `get_term` for that rate's `term_ids` without expanding the backend rate payload.
   - Active vs out-of-window (expired or future) rates and fees partition against `as_of` when present (`search_cards`) or the current Hong Kong business date (`Asia/Hong_Kong`, [ADR 0033](./0033-business-dates.md)) when absent (`get_card`); out-of-window rows collapse into a bottom disclosure per card.
   - Annual fees follow [ADR 0012](./0012-card-fees.md)'s three-state model verbatim: empty `fees` renders explicitly as "Not researched" (never "No annual fee"); `fee_hkd = 0` with `not_applicable` renders as no annual fee; other rows show amount (or "Amount unresearched"), human-readable `waiver_policy`, and clickable `source_url` / `waiver_source_url` links.
   - Footer "Report outdated" supports selecting a `card_id` or `rate_id`, and expanded term boxes support direct `term_id` reporting via `report_issue`.

4. **Shared host-themed, zero-framework, zero-network single-file HTML bundles.**
   - Both views share `packages/mcp-worker/apps/shared/` for theme sync (`applyDocumentTheme` and `applyHostStyleVariables` on connect and `onhostcontextchanged`), locale chrome (`hostContext.locale` starting with `zh` → Traditional Chinese `zh-HK`, else English, with a manual `EN / 繁中` toggle; D1 fact fields stay English per [ADR 0003](./0003-facts-language.md)), provenance badges, term drawers, and the `report_issue` panel.
   - Controls requiring `serverTools` or `openLinks` are hidden when the host does not advertise those capabilities. External links (`source_url`, `waiver_source_url`, `tapclause.com/cards/<id>`) open via `app.openLink`.
   - Built with zero-framework Vanilla TypeScript via esbuild into self-contained HTML strings embedded in `packages/mcp-worker`. Resource CSP declares empty `connectDomains: []` and `resourceDomains: []`.

5. **Adoption telemetry via existing Analytics Engine counters.**
   - [ADR 0016](./0016-usage-counters.md)'s closed `blob3` RPC method enum includes `resources/list` and `resources/read` so real-world MCP App loads remain visible per coarse client bucket without adding new datasets, columns, or client-side analytics.

## Considered Options

- **Scope MCP Apps to `score_candidates` only (leaving `get_card` and `search_cards` headless).** Dropped: card-inspection and card-discovery queries are the other half of end-user conversations; leaving them headless hides provenance, issuer T&C links, three-state annual-fee coverage, and the report path whenever a person asks about a card directly.
- **Attach UI views to `lookup_rates`, `search_terms`, `get_term`, or `get_guide`.** Dropped: `lookup_rates`, `search_terms`, and `get_term` are intermediate or fan-out lookups that would spam chat threads with frames, and `get_guide` is Markdown prose that hosts already render natively in the person's language.
- **Add `term_kinds` to `get_card` / `search_cards` rate rows so `card-view` can draw per-kind pills without calling `get_term`.** Dropped: expands the read payload for every headless caller just to decorate a UI; a lazy `N terms` button keeps the tool contract compact.
- **Include live re-scoring inside `score-view` (edit amount, toggle `checked_exclusions`, call `score_candidates`).** Dropped: drifts toward a standalone consumer calculator ([ADR 0001](./0001-product-shape.md)) and diverges from the caller's conversation state.
- **Reuse Preact from `packages/site` for the iframe bundles.** Dropped: `packages/mcp-worker` has no UI framework runtime dependencies; shared Vanilla TypeScript keeps both bundles small and build-isolated inside the Worker package.

## Consequences

- Hosts supporting `io.modelcontextprotocol/ui` render TapClause's branded inline views for both spend scoring (`ui://tapclause/score-view`) and card inspection/discovery (`ui://tapclause/card-view`); non-supporting hosts see zero protocol or payload change.
- `packages/mcp-worker/scripts/build-apps.mjs` compiles both views from `packages/mcp-worker/apps/` (sharing `apps/shared/`) into generated HTML modules embedded in the Worker.
- Because both views live under `packages/mcp-worker/apps/`, changes remain gated by owner review per `AGENTS.md` and `.github/CODEOWNERS`.
