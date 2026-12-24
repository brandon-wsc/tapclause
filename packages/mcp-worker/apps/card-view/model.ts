import {
  isObject,
  isWithinEffectiveWindow,
  unwrapPayload,
  type McpContentBlock,
  type Provenance,
  type WaiverPolicy,
} from "../shared/types.js";

export {
  cardUrl,
  exclusiveGroupKey,
  formatHkd,
  formatRateDisplay,
  isSafeHttpUrl,
  isWithinEffectiveWindow,
  parseReportResult,
  parseTermPayload,
  resolveLocale,
  sharedExclusiveGroups,
  todayHkDate,
  type Locale,
  type Provenance,
  type ProvenanceKind,
  type ReportDraft,
  type ReportOption,
  type ReportTargetKind,
  type TermLoadState,
  type TermRecord,
  type WaiverPolicy,
} from "../shared/types.js";

export interface CardInfo {
  id: string;
  name: string;
  issuer: string;
  network: string;
}

export interface CardRateRow {
  rate_id: string;
  card_id: string;
  card_name: string;
  issuer: string;
  kind: "rebate_percent" | "points";
  value: number;
  unit: string;
  tag_ids: string[];
  term_ids: string[];
  effective_from: string | null;
  effective_to: string | null;
  exclusive_group: string | null;
  priority: number | null;
  source_url: string | null;
  last_verified_at: string | null;
  illustrative: boolean;
}

export interface CardFeeRow {
  id: string;
  card_id: string;
  kind: "annual";
  fee_hkd: number | null;
  waiver_policy: WaiverPolicy;
  waiver_source_url: string | null;
  text: string;
  source_url: string | null;
  last_verified_at: string | null;
  effective_from: string | null;
  effective_to: string | null;
  illustrative: boolean;
}

export interface MatchedEvidence {
  matched_term_ids: string[];
}

export interface CardBundleRecord {
  card: CardInfo;
  rates: CardRateRow[];
  fees: CardFeeRow[];
  term_ids: string[];
  matched_evidence?: MatchedEvidence;
  fact_counts?: { rates: number; terms: number; fees: number };
}

export interface CardCandidatePointer {
  card_id: string;
  matched_evidence: MatchedEvidence;
}

export type CardLoadState =
  | { status: "loading" }
  | { status: "ready"; bundle: CardBundleRecord }
  | { status: "error"; message: string };

export interface SearchFilters {
  issuer?: string | null;
  tag_id?: string | null;
}

export type CardViewPayload =
  | {
      kind: "cards";
      provenance: Provenance;
      seed_as_of: string | null;
      as_of: string | null;
      query?: string;
      filters?: SearchFilters;
      unknownTagId: string | null;
      degradedArms: string[];
      cards: CardBundleRecord[];
    }
  | {
      kind: "candidates";
      provenance: Provenance;
      seed_as_of: string | null;
      as_of: string | null;
      query: string;
      filters?: SearchFilters;
      unknownTagId: string | null;
      degradedArms: string[];
      candidates: CardCandidatePointer[];
    }
  | {
      kind: "error";
      provenance?: Provenance;
      seed_as_of?: string | null;
      error: string;
      detail?: string;
    };

export type FeeSummaryState =
  | { state: "not_researched" }
  | { state: "out_of_window" }
  | { state: "no_fee"; fee: CardFeeRow }
  | { state: "fee"; fees: CardFeeRow[]; primaryFeeHkd: number | null };

export function partitionByWindow<
  T extends { effective_from: string | null; effective_to: string | null },
>(rows: readonly T[], date: string): { active: T[]; inactive: T[] } {
  const active: T[] = [];
  const inactive: T[] = [];
  for (const row of rows) {
    if (isWithinEffectiveWindow(row.effective_from, row.effective_to, date)) {
      active.push(row);
    } else {
      inactive.push(row);
    }
  }
  return { active, inactive };
}

export function feeSummaryState(
  activeFees: readonly CardFeeRow[],
  totalFeeCount = activeFees.length,
): FeeSummaryState {
  if (activeFees.length === 0) {
    return totalFeeCount > 0
      ? { state: "out_of_window" }
      : { state: "not_researched" };
  }
  if (
    activeFees.every(
      (f) => f.fee_hkd === 0 && f.waiver_policy === "not_applicable",
    )
  ) {
    return { state: "no_fee", fee: activeFees[0] };
  }
  return {
    state: "fee",
    fees: [...activeFees],
    primaryFeeHkd: activeFees[0].fee_hkd,
  };
}

function defaultProvenance(): Provenance {
  return { kind: "no-facts", illustrative: false, note: "" };
}

function readProvenance(raw: Record<string, unknown>): Provenance {
  return isObject(raw.provenance)
    ? (raw.provenance as unknown as Provenance)
    : defaultProvenance();
}

function readAsOf(raw: Record<string, unknown>): string | null {
  if (typeof raw.as_of === "string") return raw.as_of;
  if (isObject(raw.filters) && typeof raw.filters.as_of === "string") {
    return raw.filters.as_of;
  }
  return null;
}

function readFilters(raw: Record<string, unknown>): SearchFilters | undefined {
  if (!isObject(raw.filters)) return undefined;
  const issuer =
    typeof raw.filters.issuer === "string" ? raw.filters.issuer : null;
  const tag_id =
    typeof raw.filters.tag_id === "string" ? raw.filters.tag_id : null;
  if (!issuer && !tag_id) return undefined;
  return { issuer, tag_id };
}

function readUnknownTagId(raw: Record<string, unknown>): string | null {
  return typeof raw.unknown_tag_id === "string" ? raw.unknown_tag_id : null;
}

function readDegradedArms(raw: Record<string, unknown>): string[] {
  if (!Array.isArray(raw.degraded_arms)) return [];
  return raw.degraded_arms.filter((a): a is string => typeof a === "string");
}

function normalizeCandidate(raw: unknown): CardCandidatePointer | null {
  if (!isObject(raw) || typeof raw.card_id !== "string") return null;
  const matched =
    isObject(raw.matched_evidence) &&
    Array.isArray(raw.matched_evidence.matched_term_ids)
      ? raw.matched_evidence.matched_term_ids.filter(
          (id): id is string => typeof id === "string",
        )
      : [];
  return {
    card_id: raw.card_id,
    matched_evidence: { matched_term_ids: matched },
  };
}

export function parseCardViewPayload(
  structuredContent: unknown,
  content?: readonly McpContentBlock[],
): CardViewPayload | null {
  const raw = unwrapPayload(structuredContent, content);
  if (!raw || typeof raw.ok !== "boolean") return null;

  const seedAsOf = typeof raw.seed_as_of === "string" ? raw.seed_as_of : null;

  if (!raw.ok) {
    return {
      kind: "error",
      provenance: isObject(raw.provenance)
        ? (raw.provenance as unknown as Provenance)
        : undefined,
      seed_as_of: seedAsOf,
      error: typeof raw.error === "string" ? raw.error : "unknown_error",
      detail: typeof raw.detail === "string" ? raw.detail : undefined,
    };
  }

  if (isObject(raw.card) && Array.isArray(raw.rates)) {
    const bundle: CardBundleRecord = {
      card: raw.card as unknown as CardInfo,
      rates: raw.rates as unknown as CardRateRow[],
      fees: Array.isArray(raw.fees) ? (raw.fees as unknown as CardFeeRow[]) : [],
      term_ids: Array.isArray(raw.term_ids)
        ? raw.term_ids.filter((id): id is string => typeof id === "string")
        : [],
    };
    return {
      kind: "cards",
      provenance: readProvenance(raw),
      seed_as_of: seedAsOf,
      as_of: null,
      unknownTagId: null,
      degradedArms: [],
      cards: [bundle],
    };
  }

  if (Array.isArray(raw.records)) {
    return {
      kind: "cards",
      provenance: readProvenance(raw),
      seed_as_of: seedAsOf,
      as_of: readAsOf(raw),
      query: typeof raw.query === "string" ? raw.query : undefined,
      filters: readFilters(raw),
      unknownTagId: readUnknownTagId(raw),
      degradedArms: readDegradedArms(raw),
      cards: raw.records as unknown as CardBundleRecord[],
    };
  }

  if (Array.isArray(raw.candidates)) {
    const candidates: CardCandidatePointer[] = [];
    for (const item of raw.candidates) {
      const normalized = normalizeCandidate(item);
      if (normalized) candidates.push(normalized);
    }
    return {
      kind: "candidates",
      provenance: readProvenance(raw),
      seed_as_of: seedAsOf,
      as_of: readAsOf(raw),
      query: typeof raw.query === "string" ? raw.query : "",
      filters: readFilters(raw),
      unknownTagId: readUnknownTagId(raw),
      degradedArms: readDegradedArms(raw),
      candidates,
    };
  }

  return null;
}

export function parseGetCardResult(
  structuredContent: unknown,
  content?: readonly McpContentBlock[],
): { ok: true; bundle: CardBundleRecord } | { ok: false; message: string } {
  const parsed = parseCardViewPayload(structuredContent, content);
  if (!parsed) return { ok: false, message: "Invalid response" };
  if (parsed.kind === "cards" && parsed.cards.length > 0) {
    return { ok: true, bundle: parsed.cards[0] };
  }
  if (parsed.kind === "error") {
    return { ok: false, message: parsed.detail ?? parsed.error };
  }
  return { ok: false, message: "not_found" };
}
