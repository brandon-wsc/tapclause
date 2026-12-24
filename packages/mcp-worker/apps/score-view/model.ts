export type Locale = "zh-HK" | "en";

export type ProvenanceKind =
  | "cited-seed"
  | "mixed-seed"
  | "synthetic-seed"
  | "no-facts";

export interface Provenance {
  kind: ProvenanceKind;
  illustrative: boolean;
  note: string;
}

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

export interface TermRecord {
  id: string;
  card_id: string;
  kind: string;
  text: string;
  source_url: string | null;
  last_verified_at: string | null;
  effective_from: string | null;
  effective_to: string | null;
  illustrative: boolean;
}

export type TermLoadState =
  | { status: "loading" }
  | { status: "ready"; term: TermRecord }
  | { status: "error"; message: string };

export interface ReportDraft {
  targetKind: "rate" | "term";
  targetId: string;
  cardName: string;
  field: string;
  claimedValue: string;
  evidenceUrl: string;
  note: string;
  submitState: "idle" | "submitting" | "done" | "error";
  feedback?: string;
}

export interface PartitionedCandidates {
  eligible: CandidateRow[];
  failed: CandidateRow[];
}

export function resolveLocale(hostLocale?: string): Locale {
  if (
    typeof hostLocale === "string" &&
    hostLocale.trim().toLowerCase().startsWith("zh")
  ) {
    return "zh-HK";
  }
  return "en";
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

export function exclusiveGroupKey(cardId: string, group: string): string {
  return `${cardId}\0${group}`;
}

export function sharedExclusiveGroups(
  candidates: readonly CandidateRow[],
): Set<string> {
  const counts = new Map<string, number>();
  for (const row of candidates) {
    if (!row.exclusive_group) continue;
    const key = exclusiveGroupKey(row.card_id, row.exclusive_group);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const shared = new Set<string>();
  for (const [key, count] of counts) {
    if (count > 1) shared.add(key);
  }
  return shared;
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

const HKD_FORMAT = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatHkd(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `HK$${HKD_FORMAT.format(value)}`;
}

export function formatRateDisplay(
  value: number,
  kind: "rebate_percent" | "points",
  unit: string,
): string {
  if (kind === "rebate_percent") return `${value}%`;
  if (unit === "points_per_hkd") return `${value}x pts`;
  if (unit === "hkd_per_mile") return `$${value}/mi`;
  return `${value} ${unit}`;
}

export function cardUrl(cardId: string): string {
  const slug = cardId.replace(/^card_/, "").replace(/_/g, "-");
  return `https://tapclause.com/cards/${encodeURIComponent(slug)}`;
}

export function isSafeHttpUrl(raw: string | null | undefined): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    return host !== "example.invalid" && !host.endsWith(".example.invalid");
  } catch {
    return false;
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractTextJson(
  content: readonly { type: string; text?: string }[] | undefined,
): unknown {
  if (!content) return null;
  for (const block of content) {
    if (block.type === "text" && typeof block.text === "string") {
      try {
        return JSON.parse(block.text) as unknown;
      } catch {
        continue;
      }
    }
  }
  return null;
}

function unwrapPayload(
  structuredContent: unknown,
  content?: readonly { type: string; text?: string }[],
): Record<string, unknown> | null {
  const raw = isObject(structuredContent)
    ? structuredContent
    : extractTextJson(content);
  return isObject(raw) ? raw : null;
}

export function parseScorePayload(
  structuredContent: unknown,
  content?: readonly { type: string; text?: string }[],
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

export function parseTermPayload(
  structuredContent: unknown,
  content?: readonly { type: string; text?: string }[],
): { ok: true; term: TermRecord } | { ok: false; message: string } {
  const raw = unwrapPayload(structuredContent, content);
  if (!raw) return { ok: false, message: "Invalid response" };
  if (raw.ok === true && isObject(raw.term)) {
    return { ok: true, term: raw.term as unknown as TermRecord };
  }
  const err = typeof raw.error === "string" ? raw.error : "not_found";
  return { ok: false, message: err };
}

export function parseReportResult(
  structuredContent: unknown,
  content?: readonly { type: string; text?: string }[],
): { ok: true; reportId: string } | { ok: false; message: string } {
  const raw = unwrapPayload(structuredContent, content);
  if (!raw) return { ok: false, message: "Invalid response" };
  if (raw.ok === true && typeof raw.report_id === "string") {
    return { ok: true, reportId: raw.report_id };
  }
  const detail =
    typeof raw.detail === "string"
      ? raw.detail
      : typeof raw.error === "string"
        ? raw.error
        : "report_failed";
  return { ok: false, message: detail };
}
