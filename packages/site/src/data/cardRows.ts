import { type Locale, t } from "../i18n";
import type { CardTerm, CatalogCard } from "./catalog";

type AnnualFee = CatalogCard["fees"][number];

export function formatShownRate(locale: Locale, value: number, unit: string): string {
  if (unit === "percent") return `${value}%`;
  const cd = t(locale).cardDetail;
  const template = cd.rateUnits[unit as keyof typeof cd.rateUnits];
  return template ? template.replace("{value}", String(value)) : `${value} ${unit}`;
}

export function formatNetwork(network: string): string {
  return network.toUpperCase().split("/").join(" / ");
}

export function displayAliases(card: CatalogCard): string[] {
  return card.aliases.filter((alias) => alias.toLowerCase() !== card.name.toLowerCase());
}

export function annualFeeDisplay(
  locale: Locale,
  fee: AnnualFee | null,
): { amount: string; waiver: string } | null {
  if (!fee) return null;
  const cd = t(locale).cardDetail;
  const waiverMap = cd.waiverPolicies as Record<string, string | undefined>;
  return {
    amount: fee.feeHkd === null ? cd.feeUnknown : `HK$${fee.feeHkd.toLocaleString("en-US")}`,
    waiver: waiverMap[fee.waiverPolicy] ?? fee.waiverPolicy,
  };
}

export function minSpendLine(locale: Locale, term: CardTerm): string | null {
  if (term.kind !== "min_spend" || term.thresholdHkd === null) return null;
  const cd = t(locale).cardDetail;
  const periodMap = cd.periods as Record<string, string | undefined>;
  const amount = term.thresholdHkd.toLocaleString("en-US");
  const period = term.period ? periodMap[term.period] : undefined;
  return period
    ? cd.minSpendPeriod.replace("{amount}", amount).replace("{period}", period)
    : cd.minSpendSummary.replace("{amount}", amount);
}

export function termSummaryLines(locale: Locale, term: CardTerm): string[] {
  const cd = t(locale).cardDetail;
  const periodMap = cd.periods as Record<string, string | undefined>;
  const termKindMap = cd.termKinds as Record<string, string | undefined>;
  const parts: string[] = [];
  if (term.capHkd !== null) {
    const cap = term.capHkd.toLocaleString("en-US");
    const period = term.period ? periodMap[term.period] : undefined;
    parts.push(
      period
        ? cd.capSummary.replace("{cap}", cap).replace("{period}", period)
        : cd.capNoPeriod.replace("{cap}", cap),
    );
  }
  const spend = minSpendLine(locale, term);
  if (spend) parts.push(spend);
  if (term.kind === "merchant_list" || term.kind === "registration_required") {
    parts.push(
      term.kind === "registration_required" && term.registerBy
        ? cd.registerBySummary.replace("{date}", term.registerBy)
        : (termKindMap[term.kind] ?? term.kind),
    );
  }
  if (term.kind === "geo" || term.kind === "channel") {
    parts.push(termKindMap[term.kind] ?? term.kind);
  }
  return parts;
}
