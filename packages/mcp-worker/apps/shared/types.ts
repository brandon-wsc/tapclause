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

export type WaiverPolicy =
  | "not_applicable"
  | "first_year"
  | "spend_threshold"
  | "conditional"
  | "on_request"
  | "none_known"
  | "unknown";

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

export type ReportTargetKind = "card" | "rate" | "term";

export interface ReportOption {
  kind: ReportTargetKind;
  id: string;
  label: string;
}

export interface ReportDraft {
  targetKind: ReportTargetKind;
  targetId: string;
  cardName: string;
  field: string;
  claimedValue: string;
  evidenceUrl: string;
  note: string;
  submitState: "idle" | "submitting" | "done" | "error";
  feedback?: string;
}

export interface McpContentBlock {
  type: string;
  text?: string;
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

export function cardUrl(cardId: string): string {
  const slug = cardId.replace(/^card_/, "").replace(/_/g, "-");
  return `https://tapclause.com/cards/${encodeURIComponent(slug)}`;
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

const HK_DATE_FORMAT = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Hong_Kong",
});

export function todayHkDate(now: Date = new Date()): string {
  return HK_DATE_FORMAT.format(now);
}

export function isWithinEffectiveWindow(
  from: string | null,
  to: string | null,
  asOf: string,
): boolean {
  return (from === null || from <= asOf) && (to === null || to >= asOf);
}

export function exclusiveGroupKey(cardId: string, group: string): string {
  return `${cardId}\0${group}`;
}

export function sharedExclusiveGroups(
  rows: readonly { card_id: string; exclusive_group: string | null }[],
): Set<string> {
  const counts = new Map<string, number>();
  for (const row of rows) {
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

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractTextJson(
  content: readonly McpContentBlock[] | undefined,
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

export function unwrapPayload(
  structuredContent: unknown,
  content?: readonly McpContentBlock[],
): Record<string, unknown> | null {
  const raw = isObject(structuredContent)
    ? structuredContent
    : extractTextJson(content);
  return isObject(raw) ? raw : null;
}

export function parseTermPayload(
  structuredContent: unknown,
  content?: readonly McpContentBlock[],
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
  content?: readonly McpContentBlock[],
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
