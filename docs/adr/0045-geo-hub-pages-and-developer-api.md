# 0045 — Faceted card hubs and a developer API page

- **Date:** 2026-12-13

## Context

[ADR 0038](./0038-geo-discovery-and-guide-pages.md) and [0042](./0042-bilingual-guides-and-mcp-discovery.md) built the static GEO discovery surface — landing pages, `/cards`, `/guides`, `/llms.txt`, the server card, and bilingual `hreflang` pairs — and [ADR 0043](./0043-card-fact-sheets.md) added per-card fact sheets. Two crawlable gaps remained:

1. **Spend categories and issuers had no landing pages of their own.** Category-shaped queries ("dining credit cards") and issuer-shaped queries ("HSBC credit cards") could only land on the `/cards` index, which lists every card and carries no category- or issuer-specific title, description, or structured data.
2. **Developers had no human-facing entry point.** The public MCP/JSON-RPC contract lived in the repo and `/skill.md`, and discovery endpoints were listed in `/llms.txt`; a person evaluating the API had no single page explaining connection, tools, and boundaries.

## Decision

1. **Faceted hubs under the existing `/cards` information architecture.** `/cards/tag/<tag-id>` and `/cards/issuer/<issuer-slug>` serve zh-HK, and `/en/cards/tag/<tag-id>` and `/en/cards/issuer/<issuer-slug>` serve en, with `hreflang` pairs. `packages/site` generates them at build time from the seed catalog. Cards are listed alphabetically by issuer and card name — facts only, never rankings. Each hub emits `CollectionPage`, `BreadcrumbList`, and the MCP `WebAPI` JSON-LD nodes, appears in `sitemap.xml` with the snapshot date, and is linked from `/cards` and from the issuer and tag labels on each card sheet. The existing `/cards/*` and `/en/cards/*` Link-header rules already cover nested paths, so `_headers` gains no per-hub entries.
2. **A bilingual developer page at `/developers` and `/en/developers`.** The page documents the public, no-auth, stateless Streamable HTTP MCP endpoint (`POST /mcp`) and its raw JSON-RPC form, copy-paste curl and fetch calls, the tool inventory generated from `skills/tapclause/SKILL.md`, the discovery endpoints, and the no-personal-data and no-SLA boundaries. The curl example reuses `demoCall` from `packages/site/src/data/demo.ts` rather than hand-writing request numbers, and the fetch example shows a `lookup_rates` call. The product FAQ gains a matching pair of API entries in both locales. JSON-LD is `TechArticle`, `BreadcrumbList`, and the MCP `WebAPI` node; the page is in `sitemap.xml` and the Link headers.
3. **HTML is the human surface; the contract stays the authority.** The MCP contract and tool schemas remain the source of truth, while `/llms.txt`, `/skill.md`, and `/.well-known/mcp/server-card.json` remain the machine discovery surfaces ([ADR 0038](./0038-geo-discovery-and-guide-pages.md), [ADR 0042](./0042-bilingual-guides-and-mcp-discovery.md)).

New domain guides continue to ship through the [ADR 0037](./0037-domain-guides-sot.md) single-source path and need no separate decision.

## Consequences

- Adding a tag or issuer to `seed/seed.sql` adds its hub pages on the next site build; removing one removes its pages.
- Card aliases are displayed on card detail pages and included in the `/cards` filter text when they differ from the card name (a refinement of [ADR 0043](./0043-card-fact-sheets.md)).
- The developer page can lag a tool-schema change until the site is rebuilt; the linked contract and generated tool table remain consistent with `SKILL.md` at build time.
- Hard Boundary 1 (facts only, no ranking) and Hard Boundary 3 (no personal data) stay unchanged.
