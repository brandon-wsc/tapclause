import {
  sharedMessagesFor,
  termKindLabel,
  waiverPolicyLabel,
  type SharedMessages,
} from "../shared/i18n.js";
import type { Locale } from "./model.js";

export { termKindLabel, waiverPolicyLabel };

export interface CardViewMessages extends SharedMessages {
  loading: string;
  errorPrefix: string;
  emptyTitle: string;
  emptyBody: string;
  unknownTagWarning: (tagId: string) => string;
  degradedWarning: (arms: string) => string;
  ratesHeading: string;
  feesHeading: string;
  noActiveRates: string;
  feeNotResearched: string;
  feeNotResearchedHint: string;
  feeOutOfWindow: string;
  feeOutOfWindowHint: string;
  noAnnualFee: string;
  feeAmountUnresearched: string;
  feePerYear: (formatted: string) => string;
  waiverSourceLink: string;
  termsButton: (count: number) => string;
  matchedTermsButton: (count: number) => string;
  activeRateCount: (count: number) => string;
  inactiveDisclosure: (ratesCount: number, feesCount: number) => string;
  inactiveRatesLabel: string;
  inactiveFeesLabel: string;
  candidateLoading: string;
  candidateErrorPrefix: string;
  footerNote: string;
}

const EN: CardViewMessages = {
  ...sharedMessagesFor("en"),
  loading: "Loading card facts…",
  errorPrefix: "Unable to load cards",
  emptyTitle: "No matching cards",
  emptyBody: "No cards survived verification for this query.",
  unknownTagWarning: (tagId) => `Unknown tag ignored: ${tagId}`,
  degradedWarning: (arms) => `Partial retrieval (degraded: ${arms}).`,
  ratesHeading: "Earn rates",
  feesHeading: "Annual fee",
  noActiveRates: "No active rates on this date.",
  feeNotResearched: "Not researched",
  feeNotResearchedHint:
    "Annual fee has not been verified yet — do not assume no annual fee.",
  feeOutOfWindow: "Out-of-window fee",
  feeOutOfWindowHint:
    "No annual fee record is active on this date — see out-of-window records below.",
  noAnnualFee: "No annual fee",
  feeAmountUnresearched: "Amount unresearched",
  feePerYear: (formatted) => `${formatted} / yr`,
  waiverSourceLink: "Waiver source ↗",
  termsButton: (count) => `${count} ${count === 1 ? "term" : "terms"}`,
  matchedTermsButton: (count) => `Matched terms (${count})`,
  activeRateCount: (count) =>
    `${count} active ${count === 1 ? "rate" : "rates"}`,
  inactiveDisclosure: (ratesCount, feesCount) => {
    const parts: string[] = [];
    if (ratesCount > 0) {
      parts.push(`${ratesCount} ${ratesCount === 1 ? "rate" : "rates"}`);
    }
    if (feesCount > 0) {
      parts.push(`${feesCount} ${feesCount === 1 ? "fee" : "fees"}`);
    }
    return `Out-of-window (${parts.join(", ")})`;
  },
  inactiveRatesLabel: "Out-of-window rates",
  inactiveFeesLabel: "Out-of-window fees",
  candidateLoading: "Loading card details…",
  candidateErrorPrefix: "Could not load card",
  footerNote:
    "Curated HK card facts only — no ranking. Tap terms for issuer clauses.",
};

const ZH_HK: CardViewMessages = {
  ...sharedMessagesFor("zh-HK"),
  loading: "正在載入信用卡資料…",
  errorPrefix: "未能載入信用卡資料",
  emptyTitle: "沒有符合條件的信用卡",
  emptyBody: "是次查詢沒有回傳符合核實條件的信用卡。",
  unknownTagWarning: (tagId) => `未識別標籤：${tagId}`,
  degradedWarning: (arms) => `部分檢索降級（${arms}）。`,
  ratesHeading: "回贈比率",
  feesHeading: "年費",
  noActiveRates: "此日期沒有生效比率。",
  feeNotResearched: "尚未核實",
  feeNotResearchedHint: "年費資料尚未核實，請勿假設免年費。",
  feeOutOfWindow: "非生效期年費",
  feeOutOfWindowHint: "此日期沒有生效年費紀錄，請查閱下方非生效期紀錄。",
  noAnnualFee: "免年費",
  feeAmountUnresearched: "金額未核實",
  feePerYear: (formatted) => `${formatted}／年`,
  waiverSourceLink: "豁免來源 ↗",
  termsButton: (count) => `${count} 條條款`,
  matchedTermsButton: (count) => `相關條款（${count}）`,
  activeRateCount: (count) => `${count} 項生效比率`,
  inactiveDisclosure: (ratesCount, feesCount) => {
    const parts: string[] = [];
    if (ratesCount > 0) parts.push(`${ratesCount} 項比率`);
    if (feesCount > 0) parts.push(`${feesCount} 項年費`);
    return `非生效期紀錄（${parts.join("、")}）`;
  },
  inactiveRatesLabel: "非生效期比率",
  inactiveFeesLabel: "非生效期年費",
  candidateLoading: "正在載入信用卡詳情…",
  candidateErrorPrefix: "未能載入信用卡",
  footerNote: "僅提供已核對香港信用卡事實，不作排名。點擊條款可查發卡機構原文。",
};

export function messagesFor(locale: Locale): CardViewMessages {
  return locale === "zh-HK" ? ZH_HK : EN;
}
