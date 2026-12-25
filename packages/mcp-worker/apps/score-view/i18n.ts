import {
  sharedMessagesFor,
  termKindLabel,
  type SharedMessages,
} from "../shared/i18n.js";
import type { ConditionStatus, Locale } from "./model.js";

export { termKindLabel };

export interface Messages extends SharedMessages {
  loading: string;
  errorPrefix: string;
  emptyTitle: string;
  emptyBody: string;
  outsideHk: string;
  insideHk: string;
  unknownTagsWarning: string;
  unmatchedCheckedWarning: string;
  conditionStatus: Record<ConditionStatus, string>;
  failedDisclosure: (count: number, names: string) => string;
  footerNote: string;
}

const EN: Messages = {
  ...sharedMessagesFor("en"),
  loading: "Checking issuer terms…",
  errorPrefix: "Unable to score spend",
  emptyTitle: "No eligible rates",
  emptyBody: "No matching rates were returned for this spend.",
  outsideHk: "Outside HK",
  insideHk: "Local HK",
  unknownTagsWarning: "Unknown tags ignored:",
  unmatchedCheckedWarning: "Unmatched checked exclusions:",
  conditionStatus: {
    passed: "Passed",
    applied: "Applied",
    failed: "Unmet",
    unchecked: "Check",
    caller_settled: "Cleared",
    outside_window: "Expired",
  },
  failedDisclosure: (count, names) =>
    `${count} ${count === 1 ? "rate" : "rates"} did not meet conditions (${names})`,
  footerNote:
    "Curated HK card facts only — no ranking. Tap any tag for issuer terms.",
};

const ZH_HK: Messages = {
  ...sharedMessagesFor("zh-HK"),
  loading: "正在核對發卡機構條款…",
  errorPrefix: "未能計算簽賬回贈",
  emptyTitle: "沒有符合條件的比率",
  emptyBody: "是次簽賬沒有回傳適用比率。",
  outsideHk: "香港以外商戶",
  insideHk: "香港本地商戶",
  unknownTagsWarning: "未識別標籤：",
  unmatchedCheckedWarning: "未配對已核實排除項：",
  conditionStatus: {
    passed: "通過",
    applied: "已套用",
    failed: "未達門檻",
    unchecked: "需留意",
    caller_settled: "已確認",
    outside_window: "已過期",
  },
  failedDisclosure: (count, names) => `${count} 項比率未符合條件（${names}）`,
  footerNote:
    "僅提供已核對香港信用卡事實，不作排名。點擊標籤可查發卡機構原文。",
};

export function messagesFor(locale: Locale): Messages {
  return locale === "zh-HK" ? ZH_HK : EN;
}
