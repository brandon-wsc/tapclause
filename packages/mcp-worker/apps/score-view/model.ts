import {
  unwrapPayload,
  type McpContentBlock,
  type Provenance,
} from "../shared/types.js";

export {
  cardUrl,
  exclusiveGroupKey,
  formatHkd,
  formatRateDisplay,
  isSafeHttpUrl,
  parseReportResult,
  parseTermPayload,
  resolveLocale,
  sharedExclusiveGroups,
  type Locale,
  type Provenance,
  type ProvenanceKind,
  type ReportDraft,
  type ReportOption,
  type ReportTargetKind,
  type TermLoadState,
  type TermRecord,
} from "../shared/types.js";

export type ConditionStatus =
  | "passed"
  | "applied"
  | "failed"
  | "unchecked"
  | "caller_settled"
  | "outside_window";

export interface ConditionItem {
  term_id: string;
  kind: string;
  key: string;
  status: ConditionStatus;
}

export interface CandidateRow {
  rate_id: string;
  card_id: string;
  card_name: string;
  kind: "rebate_percent" | "points";
  value: number;
  unit: string;
  calculated_rebate_hkd: number | null;
  unknown_exclusions: string[];
  failed_terms: string[];
  conditions: ConditionItem[];
  effective_from: string | null;
  effective_to: string | null;
  exclusive_group: string | null;
  priority: number | null;
  source_url: string | null;
  last_verified_at: string | null;
  illustrative: boolean;
}

export interface ScoreSuccess {
  ok: true;
  provenance: Provenance;
  seed_as_of: string | null;
  amount_hkd: number;
  currency: string;
  fx_rate: number | null;
  tag_ids: string[];
  unknown_tag_ids?: string[];
  unmatched_checked_exclusions?: string[];
  as_of: string;
  merchant_checked: string | null;
  merchant_outside_hk: boolean | null;
  total: number;
  candidates: CandidateRow[];
}

export interface ScoreFailure {
  ok: false;
  provenance?: Provenance;
  seed_as_of?: string | null;
  error: string;
  detail?: string;
}

export type ScorePayload = ScoreSuccess | ScoreFailure;

export interface PartitionedCandidates {
  eligible: CandidateRow[];
  failed: CandidateRow[];
}

export function partitionCandidates(
  candidates: readonly CandidateRow[],
): PartitionedCandidates {
  const eligible: CandidateRow[] = [];
  const failed: CandidateRow[] = [];
  for (const row of candidates) {
    if (row.failed_terms.length > 0) {
      failed.push(row);
    } else {
      eligible.push(row);
    }
  }
  return { eligible, failed };
}

export function actionableConditions(
  conditions: readonly ConditionItem[],
  includeFailed: boolean,
): ConditionItem[] {
  return conditions.filter(
    (c) =>
      c.status === "unchecked" ||
      c.status === "applied" ||
      (includeFailed && c.status === "failed"),
  );
}

export function parseScorePayload(
  structuredContent: unknown,
  content?: readonly McpContentBlock[],
): ScorePayload | null {
  const raw = unwrapPayload(structuredContent, content);
  if (!raw || typeof raw.ok !== "boolean") return null;
  if (!raw.ok) {
    return {
      ok: false,
      error: typeof raw.error === "string" ? raw.error : "unknown_error",
      detail: typeof raw.detail === "string" ? raw.detail : undefined,
      seed_as_of: typeof raw.seed_as_of === "string" ? raw.seed_as_of : null,
    };
  }
  if (!Array.isArray(raw.candidates)) return null;
  return raw as unknown as ScoreSuccess;
}
