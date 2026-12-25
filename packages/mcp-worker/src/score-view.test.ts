import { describe, expect, it } from "vitest";
import {
  actionableConditions,
  exclusiveGroupKey,
  isSafeHttpUrl,
  parseScorePayload,
  partitionCandidates,
  resolveLocale,
  sharedExclusiveGroups,
  type CandidateRow,
  type ConditionItem,
} from "../apps/score-view/model";
import { SCORE_VIEW_HTML } from "./generated/score-view-html";

function makeCandidate(overrides: Partial<CandidateRow> = {}): CandidateRow {
  return {
    rate_id: "rate_a",
    card_id: "card_a",
    card_name: "Alpha Card",
    kind: "rebate_percent",
    value: 4,
    unit: "percent",
    calculated_rebate_hkd: 40,
    unknown_exclusions: [],
    failed_terms: [],
    conditions: [],
    effective_from: null,
    effective_to: null,
    exclusive_group: null,
    priority: null,
    source_url: "https://issuer.example/tc",
    last_verified_at: "2026-04-01",
    illustrative: false,
    ...overrides,
  };
}

describe("score-view model", () => {
  it("resolves zh* host locales to zh-HK and all others to en", () => {
    expect(resolveLocale("zh-HK")).toBe("zh-HK");
    expect(resolveLocale("zh-Hant-TW")).toBe("zh-HK");
    expect(resolveLocale("ZH")).toBe("zh-HK");
    expect(resolveLocale("en-US")).toBe("en");
    expect(resolveLocale("ja-JP")).toBe("en");
    expect(resolveLocale(undefined)).toBe("en");
  });

  it("partitions eligible and failed candidates while preserving exact server order", () => {
    const rows = [
      makeCandidate({ rate_id: "rate_z", card_id: "card_z", calculated_rebate_hkd: 10 }),
      makeCandidate({
        rate_id: "rate_fail_1",
        card_id: "card_b",
        failed_terms: ["min_spend_unmet:t1"],
        calculated_rebate_hkd: null,
      }),
      makeCandidate({ rate_id: "rate_a", card_id: "card_a", calculated_rebate_hkd: 99 }),
      makeCandidate({
        rate_id: "rate_fail_2",
        card_id: "card_c",
        failed_terms: ["settlement_unmet:t2"],
        calculated_rebate_hkd: null,
      }),
    ];

    const { eligible, failed } = partitionCandidates(rows);
    expect(eligible.map((r) => r.rate_id)).toEqual(["rate_z", "rate_a"]);
    expect(failed.map((r) => r.rate_id)).toEqual(["rate_fail_1", "rate_fail_2"]);
  });

  it("identifies exclusive groups shared by more than one rate on the same card", () => {
    const rows = [
      makeCandidate({ rate_id: "r1", card_id: "card_a", exclusive_group: "tier" }),
      makeCandidate({ rate_id: "r2", card_id: "card_a", exclusive_group: "tier" }),
      makeCandidate({ rate_id: "r3", card_id: "card_b", exclusive_group: "tier" }),
      makeCandidate({ rate_id: "r4", card_id: "card_c", exclusive_group: null }),
    ];

    expect([...sharedExclusiveGroups(rows)]).toEqual([
      exclusiveGroupKey("card_a", "tier"),
    ]);
  });

  it("rejects non-http schemes and example.invalid placeholder URLs", () => {
    expect(isSafeHttpUrl("https://www.hsbc.com.hk/cards")).toBe(true);
    expect(isSafeHttpUrl("https://example.invalid/tnc")).toBe(false);
    expect(isSafeHttpUrl("https://sub.example.invalid/tnc")).toBe(false);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl(null)).toBe(false);
  });

  it("surfaces only actionable conditions (unchecked, applied, and failed when requested)", () => {
    const conds: ConditionItem[] = [
      { term_id: "t1", kind: "settlement", key: "settlement:t1", status: "passed" },
      { term_id: "t2", kind: "cap", key: "cap:t2", status: "applied" },
      { term_id: "t3", kind: "fx_fee", key: "fx_fee:t3", status: "unchecked" },
      { term_id: "t4", kind: "min_spend", key: "min_spend:t4", status: "failed" },
      { term_id: "t5", kind: "exclusion", key: "excl", status: "caller_settled" },
    ];

    expect(actionableConditions(conds, false).map((c) => c.term_id)).toEqual([
      "t2",
      "t3",
    ]);
    expect(actionableConditions(conds, true).map((c) => c.term_id)).toEqual([
      "t2",
      "t3",
      "t4",
    ]);
  });

  it("parses structuredContent and falls back to JSON text content", () => {
    const okPayload = {
      ok: true,
      provenance: { kind: "cited-seed", illustrative: false, note: "" },
      seed_as_of: "2026-04-01",
      amount_hkd: 500,
      currency: "HKD",
      fx_rate: null,
      tag_ids: ["dining"],
      as_of: "2026-04-01",
      merchant_checked: null,
      merchant_outside_hk: null,
      total: 0,
      candidates: [],
    };
    expect(parseScorePayload(okPayload)?.ok).toBe(true);
    expect(
      parseScorePayload(undefined, [
        { type: "text", text: JSON.stringify({ ok: false, error: "missing_spend" }) },
      ]),
    ).toMatchObject({ ok: false, error: "missing_spend" });
    expect(parseScorePayload(null, [])).toBeNull();
  });
});

describe("score-view HTML bundle", () => {
  it("is self-contained with no external script or stylesheet tags and no sandbox-blocked form submit", () => {
    expect(SCORE_VIEW_HTML.startsWith("<!doctype html>")).toBe(true);
    expect(SCORE_VIEW_HTML).toContain('<main id="app"></main>');
    expect(SCORE_VIEW_HTML).not.toMatch(/<script[^>]+src=/i);
    expect(SCORE_VIEW_HTML).not.toMatch(/<link[^>]+href=/i);
    expect(SCORE_VIEW_HTML).not.toMatch(/<script[^>]+https?:\/\//i);
    expect(SCORE_VIEW_HTML).not.toMatch(/<link[^>]+https?:\/\//i);
    expect(SCORE_VIEW_HTML).not.toContain('createElement("form")');
    expect(SCORE_VIEW_HTML).not.toContain('.type="submit"');
  });
});
