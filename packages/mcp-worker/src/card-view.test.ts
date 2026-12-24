import { describe, expect, it } from "vitest";
import {
  feeSummaryState,
  isWithinEffectiveWindow,
  parseCardViewPayload,
  partitionByWindow,
  todayHkDate,
  type CardFeeRow,
  type CardRateRow,
} from "../apps/card-view/model";
import { CARD_VIEW_HTML } from "./generated/card-view-html";

function makeRate(overrides: Partial<CardRateRow> = {}): CardRateRow {
  return {
    rate_id: "rate_1",
    card_id: "card_a",
    card_name: "Alpha Card",
    issuer: "Alpha Bank",
    kind: "rebate_percent",
    value: 4,
    unit: "percent",
    tag_ids: ["online"],
    term_ids: ["term_1"],
    effective_from: null,
    effective_to: null,
    exclusive_group: null,
    priority: null,
    source_url: "https://issuer.example/rates",
    last_verified_at: "2026-04-01",
    illustrative: false,
    ...overrides,
  };
}

function makeFee(overrides: Partial<CardFeeRow> = {}): CardFeeRow {
  return {
    id: "fee_1",
    card_id: "card_a",
    kind: "annual",
    fee_hkd: 1800,
    waiver_policy: "on_request",
    waiver_source_url: "https://community.example/waiver",
    text: "Annual fee HK$1,800; often waived on request.",
    source_url: "https://issuer.example/kfs",
    last_verified_at: "2026-04-01",
    effective_from: null,
    effective_to: null,
    illustrative: false,
    ...overrides,
  };
}

describe("card-view model", () => {
  it("parses get_card payloads into a single-card cards view with null as_of", () => {
    const parsed = parseCardViewPayload({
      ok: true,
      provenance: { kind: "cited-seed", illustrative: false, note: "" },
      seed_as_of: "2026-04-01",
      card: { id: "card_a", name: "Alpha Card", issuer: "Alpha", network: "Visa" },
      rates: [makeRate()],
      fees: [makeFee()],
      term_ids: ["term_1"],
    });

    expect(parsed).toMatchObject({
      kind: "cards",
      as_of: null,
      seed_as_of: "2026-04-01",
      unknownTagId: null,
      degradedArms: [],
    });
    if (parsed?.kind === "cards") {
      expect(parsed.cards).toHaveLength(1);
      expect(parsed.cards[0].card.id).toBe("card_a");
    }
  });

  it("parses search_cards detail='cards' payloads including filters, as_of, warnings, and degraded_arms", () => {
    const parsed = parseCardViewPayload({
      ok: true,
      provenance: { kind: "mixed-seed", illustrative: true, note: "" },
      seed_as_of: "2026-04-01",
      query: "online shopping",
      detail: "cards",
      filters: {
        issuer: "HSBC",
        tag_id: "online",
        as_of: "2026-05-01",
      },
      unknown_tag_id: "bogus",
      degraded_arms: ["expand"],
      records: [
        {
          card: { id: "card_z", name: "Zeta", issuer: "HSBC", network: "Mastercard" },
          rates: [makeRate({ card_id: "card_z" })],
          fees: [],
          term_ids: [],
          similarity: 0.87,
          matched_evidence: { matched_term_ids: ["t_ev_1"] },
        },
      ],
    });

    expect(parsed).toMatchObject({
      kind: "cards",
      as_of: "2026-05-01",
      query: "online shopping",
      filters: { issuer: "HSBC", tag_id: "online" },
      unknownTagId: "bogus",
      degradedArms: ["expand"],
    });
    if (parsed?.kind === "cards") {
      expect(parsed.cards.map((c) => c.card.id)).toEqual(["card_z"]);
    }
  });

  it("parses search_cards detail='candidates' payloads without exposing similarity", () => {
    const parsed = parseCardViewPayload({
      ok: true,
      provenance: { kind: "no-facts", illustrative: false, note: "" },
      seed_as_of: "2026-04-01",
      query: "airport lounge",
      detail: "candidates",
      filters: { issuer: null, tag_id: null, as_of: "2026-05-01" },
      degraded_arms: [],
      candidates: [
        {
          card_id: "card_b",
          similarity: 0.91,
          matched_evidence: { matched_term_ids: ["t1", "t2"] },
        },
        {
          card_id: "card_a",
          similarity: 0.72,
          matched_evidence: { matched_term_ids: [] },
        },
      ],
    });

    expect(parsed).toMatchObject({
      kind: "candidates",
      as_of: "2026-05-01",
      query: "airport lounge",
      candidates: [
        { card_id: "card_b", matched_evidence: { matched_term_ids: ["t1", "t2"] } },
        { card_id: "card_a", matched_evidence: { matched_term_ids: [] } },
      ],
    });
  });

  it("parses error payloads, falls back to JSON text content, and returns null on malformed input", () => {
    expect(
      parseCardViewPayload({
        ok: false,
        error: "not_found",
        detail: "card_missing",
      }),
    ).toMatchObject({
      kind: "error",
      error: "not_found",
      detail: "card_missing",
    });

    expect(
      parseCardViewPayload(undefined, [
        {
          type: "text",
          text: JSON.stringify({
            ok: false,
            error: "search_unavailable",
          }),
        },
      ]),
    ).toMatchObject({
      kind: "error",
      error: "search_unavailable",
    });

    expect(parseCardViewPayload(null, [])).toBeNull();
  });

  it("partitions rows by effective window while preserving exact server order", () => {
    const rows = [
      makeRate({ rate_id: "r_open", effective_from: null, effective_to: null }),
      makeRate({
        rate_id: "r_expired",
        effective_from: "2025-01-01",
        effective_to: "2025-12-31",
      }),
      makeRate({
        rate_id: "r_edge_start",
        effective_from: "2026-04-15",
        effective_to: "2026-06-30",
      }),
      makeRate({
        rate_id: "r_future",
        effective_from: "2026-05-01",
        effective_to: null,
      }),
      makeRate({
        rate_id: "r_edge_end",
        effective_from: null,
        effective_to: "2026-04-15",
      }),
    ];

    const { active, inactive } = partitionByWindow(rows, "2026-04-15");
    expect(active.map((r) => r.rate_id)).toEqual([
      "r_open",
      "r_edge_start",
      "r_edge_end",
    ]);
    expect(inactive.map((r) => r.rate_id)).toEqual(["r_expired", "r_future"]);
  });

  it("models ADR 0012 three-state annual fee summary and out-of-window fees", () => {
    expect(feeSummaryState([])).toEqual({ state: "not_researched" });
    expect(feeSummaryState([], 1)).toEqual({ state: "out_of_window" });

    const freeFee = makeFee({ fee_hkd: 0, waiver_policy: "not_applicable" });
    expect(feeSummaryState([freeFee])).toEqual({
      state: "no_fee",
      fee: freeFee,
    });

    const paidFee = makeFee({ fee_hkd: 1800, waiver_policy: "on_request" });
    expect(feeSummaryState([paidFee])).toEqual({
      state: "fee",
      fees: [paidFee],
      primaryFeeHkd: 1800,
    });

    const unresearchedAmount = makeFee({
      fee_hkd: null,
      waiver_policy: "unknown",
    });
    expect(feeSummaryState([unresearchedAmount])).toEqual({
      state: "fee",
      fees: [unresearchedAmount],
      primaryFeeHkd: null,
    });
  });

  it("computes Hong Kong business dates and evaluates effective window boundaries", () => {
    expect(todayHkDate(new Date("2026-04-01T16:30:00Z"))).toBe("2026-04-02");
    expect(todayHkDate(new Date("2026-04-01T15:59:59Z"))).toBe("2026-04-01");

    expect(isWithinEffectiveWindow(null, null, "2026-04-02")).toBe(true);
    expect(isWithinEffectiveWindow("2026-04-02", "2026-04-02", "2026-04-02")).toBe(
      true,
    );
    expect(isWithinEffectiveWindow("2026-04-03", null, "2026-04-02")).toBe(false);
    expect(isWithinEffectiveWindow(null, "2026-04-01", "2026-04-02")).toBe(false);
  });
});

describe("card-view HTML bundle", () => {
  it("is self-contained with no external script or stylesheet tags, no form submit, and under 800 KB", () => {
    expect(CARD_VIEW_HTML.startsWith("<!doctype html>")).toBe(true);
    expect(CARD_VIEW_HTML).toContain('<main id="app"></main>');
    expect(CARD_VIEW_HTML).not.toMatch(/<script[^>]+src=/i);
    expect(CARD_VIEW_HTML).not.toMatch(/<link[^>]+href=/i);
    expect(CARD_VIEW_HTML).not.toMatch(/<script[^>]+https?:\/\//i);
    expect(CARD_VIEW_HTML).not.toMatch(/<link[^>]+https?:\/\//i);
    expect(CARD_VIEW_HTML).not.toContain('createElement("form")');
    expect(CARD_VIEW_HTML).not.toContain('.type="submit"');
    expect(new TextEncoder().encode(CARD_VIEW_HTML).byteLength).toBeLessThan(
      800 * 1024,
    );
  });
});
