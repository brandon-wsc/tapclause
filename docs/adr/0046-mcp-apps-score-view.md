# 0046 — MCP Apps inline view for `score_candidates`

- **Date:** 2026-12-23

## Context

TapClause runs behind personal agents as a remote MCP server. When a caller invokes `score_candidates`, the host renders only the agent's prose summary — the person never sees TapClause's brand, per-record `last_verified_at` dates, issuer `source_url` links, or the full set of `unknown_exclusions`, and has no direct path to flag an outdated clause.

The MCP Apps extension (`io.modelcontextprotocol/ui`, SEP-1865) lets an MCP server attach a `ui://` HTML resource to an existing tool via `_meta.ui.resourceUri`. Hosts that support the extension render the HTML in a sandboxed iframe fed by the tool's `structuredContent`; hosts that do not ignore `_meta.ui` and read the existing `content` and `structuredContent` unchanged.

Four existing decisions constrain the design:

- [ADR 0001](./0001-product-shape.md): facts only, no ranking or "best card" label, no standalone consumer calculator app, and no personal data.
- [ADR 0002](./0002-maintenance-surface.md): `/maintainer` is a headless agent surface; UI belongs only on the public `/mcp` surface.
- [ADR 0003](./0003-facts-language.md): fact fields stay English-canonical; translation is not done at query time.
- [ADR 0016](./0016-usage-counters.md): server-side usage counters stay coarse, privacy-preserving, and closed-enum.

## Decision

1. **Scope v1 to `score_candidates` on public `/mcp` only.**
   - Register one UI resource at `ui://tapclause/score-view` with MIME type `text/html;profile=mcp-app` on the public `/mcp` server (`buildServer`). The `/maintainer` server registers neither `_meta.ui` nor `ui://` resources.
   - Attach `_meta: { ui: { resourceUri: "ui://tapclause/score-view" }, "ui/resourceUri": "ui://tapclause/score-view" }` to `score_candidates` (emitting both the nested and legacy flat keys, matching `@modelcontextprotocol/ext-apps`) without changing its input schema, `content`, or `structuredContent` contract.
   - Discovery and plumbing tools (`resolve_alias`, `list_tags`, `lookup_rates`, `search_terms`, `search_cards`, `get_guide`) remain headless so intermediate tool calls do not clutter the conversation. `get_card` is deferred until `score_candidates` is validated in real hosts.

2. **Minimal trust-card ("receipt") layout — read, inspect, report only.**
   - The view renders eligible candidates in exact server order (`card_id`, `rate_id`) with no search/sort toolbar, no default ranking, and no winner badge, honoring [ADR 0001](./0001-product-shape.md).
   - Rows with `failed_terms` are collapsed into a bottom disclosure ("N cards did not meet conditions") rather than mixed inline with eligible rows, so the person can focus on applicable cards while still inspecting why an expected card was excluded.
   - Internal identifiers (`rate_id`, `term_id`, raw `exclusive_group` slugs) stay out of the main card layout. Condition pills surface only actionable items (`unchecked`, `applied`, and `failed` inside the collapsed disclosure) using human-readable kind labels (`Registration`, `FX fee`, `Cap`, `Exclusions`, etc.); non-stackable rates sharing an `exclusive_group` display a clean non-stackable indicator.
   - Clicking a condition pill calls `get_term` via `app.callServerTool` to expand the clause text and issuer `source_url` inline without consuming another model turn.
   - Clicking "Report outdated" in the footer opens a single inline panel (using `<button type="button">`, never `<form>` submit, because MCP Apps iframes omit `allow-forms`) where the person selects the target rate (plus a no-personal-data reminder) and submits via `app.callServerTool("report_issue", ...)`. Each row's verification date links directly to its issuer `source_url` via `app.openLink` to avoid repeating `T&C` and `Report` links on every row. Both `get_term` and `report_issue` keep their default visibility (callable by both model and app). Controls that require `serverTools` or `openLinks` are hidden when the host does not advertise those capabilities.
   - External links (`source_url` and `tapclause.com/cards/<id>`) open via `app.openLink`.
   - The view does not re-run `score_candidates` with edited spend or assumptions, and stores no wallet or personal data.

3. **Locale follows host context; facts stay English.**
   - Fixed UI chrome (headers, condition status labels, provenance badges, report form labels) defaults to Traditional Chinese (`zh-HK`) when `hostContext.locale` starts with `zh` and English otherwise, with a manual `EN / 繁中` toggle in the header.
   - Fact strings returned from D1 (card names, rate units, term text) render verbatim in English per [ADR 0003](./0003-facts-language.md).

4. **Host-themed, zero-framework, zero-network single-file HTML bundle.**
   - The iframe adopts host styling via `@modelcontextprotocol/ext-apps` (`applyDocumentTheme` and `applyHostStyleVariables` on connect and `onhostcontextchanged`), paired with a minimal TapClause brand header.
   - Built with zero-framework Vanilla TypeScript bundled into a single self-contained HTML string embedded in `packages/mcp-worker` (no runtime framework dependency, no external scripts, stylesheets, or fonts).
   - Resource CSP declares empty `connectDomains: []` and `resourceDomains: []` — all data enters via `tool-result` notifications and `callServerTool`.

5. **Adoption telemetry via existing Analytics Engine counters.**
   - Extend [ADR 0016](./0016-usage-counters.md)'s closed `blob3` RPC method enum with `resources/list` and `resources/read` so real-world MCP App loads are visible per coarse client bucket without adding new datasets, columns, or client-side analytics.

## Considered Options

- **Include live re-scoring inside the iframe (edit amount, toggle `checked_exclusions`, call `score_candidates`).** Dropped: it drifts toward a standalone consumer calculator ([ADR 0001](./0001-product-shape.md)) and diverges from the caller's conversation state unless coupled with `updateModelContext`.
- **Attach UI views to `get_card` and `lookup_rates` in v1.** Dropped: `lookup_rates` is typically an intermediate discovery step that would spam the chat thread with frames; `get_card` can follow once `score_candidates` proves host rendering and adoption.
- **Reuse Preact from `packages/site` for the iframe bundle.** Dropped: `packages/mcp-worker` currently has no UI framework dependencies; a small Vanilla TypeScript view keeps our app code tiny (~18 KB before bundling `@modelcontextprotocol/ext-apps`) and build-isolated inside the Worker package.
- **Force `tapclause.com`'s fixed visual palette instead of host tokens.** Dropped: ignoring host light/dark mode and CSS variables makes the inline card clash inside Grok, Claude, and IDE hosts.

## Consequences

- Hosts supporting `io.modelcontextprotocol/ui` render TapClause's branded fact-comparison card inline on `score_candidates`; non-supporting hosts see zero protocol or payload change.
- `packages/mcp-worker` gains a build step producing the single-file HTML module for `ui://tapclause/score-view` and adds `@modelcontextprotocol/ext-apps` (pinned, respecting `.npmrc`'s 7-day release-age gate).
- Because this adds a UI surface, changes require owner review per `AGENTS.md` and `.github/CODEOWNERS`.
- `usage.ts` gains two closed RPC method labels (`resources/list`, `resources/read`) with the same privacy and sink-confinement gates as [ADR 0016](./0016-usage-counters.md).
