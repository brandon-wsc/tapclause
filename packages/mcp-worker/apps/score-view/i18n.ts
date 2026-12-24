import type { ConditionStatus, Locale, ProvenanceKind } from "./model.js";

export interface Messages {
  brand: string;
  loading: string;
  errorPrefix: string;
  emptyTitle: string;
  emptyBody: string;
  seedAsOf: string;
  provenance: Record<ProvenanceKind, string>;
  outsideHk: string;
  insideHk: string;
  unknownTagsWarning: string;
  unmatchedCheckedWarning: string;
  nonStackable: string;
  illustrativeBadge: string;
  verifiedPrefix: string;
  unverified: string;
  cardPageLink: string;
  sourceLinkTitle: string;
  conditionStatus: Record<ConditionStatus, string>;
  termKind: Record<string, string>;
  termLoading: string;
  termErrorPrefix: string;
  termClose: string;
  effectiveWindow: string;
  reportButton: string;
  reportTitle: string;
  reportTargetLabel: string;
  reportFieldLabel: string;
  reportClaimedLabel: string;
  reportEvidenceLabel: string;
  reportNoteLabel: string;
  reportNoPii: string;
  reportSubmit: string;
  reportSubmitting: string;
  reportCancel: string;
  reportRequiredError: string;
  reportSuccess: (id: string) => string;
  failedDisclosure: (count: number, names: string) => string;
  footerNote: string;
}

const EN: Messages = {
  brand: "TapClause",
  loading: "Checking issuer terms…",
  errorPrefix: "Unable to score spend",
  emptyTitle: "No eligible rates",
  emptyBody: "No matching rates were returned for this spend.",
  seedAsOf: "Verified",
  provenance: {
    "cited-seed": "Verified facts",
    "mixed-seed": "Mixed sources",
    "synthetic-seed": "Illustrative",
    "no-facts": "No facts",
  },
  outsideHk: "Outside HK",
  insideHk: "Local HK",
  unknownTagsWarning: "Unknown tags ignored:",
  unmatchedCheckedWarning: "Unmatched checked exclusions:",
  nonStackable: "Non-stackable",
  illustrativeBadge: "Illustrative",
  verifiedPrefix: "Verified",
  unverified: "Unverified",
  cardPageLink: "Open TapClause card sheet",
  sourceLinkTitle: "Open issuer terms & conditions",
  conditionStatus: {
    passed: "Passed",
    applied: "Applied",
    failed: "Unmet",
    unchecked: "Check",
    caller_settled: "Cleared",
    outside_window: "Expired",
  },
  termKind: {
    cap: "Cap",
    exclusion: "Exclusions",
    fx_fee: "FX fee",
    min_spend: "Min spend",
    registration_required: "Registration",
    channel: "Channel",
    mcc: "MCC",
    quota: "Quota",
    merchant_list: "Merchant list",
    geo: "Region",
    targeted: "Targeted",
    eligibility: "Eligibility",
    settlement: "Settlement",
  },
  termLoading: "Loading clause…",
  termErrorPrefix: "Could not load clause",
  termClose: "Close",
  effectiveWindow: "Window",
  reportButton: "Report outdated",
  reportTitle: "Report outdated fact",
  reportTargetLabel: "Card / rate",
  reportFieldLabel: "Field",
  reportClaimedLabel: "Observed value",
  reportEvidenceLabel: "Issuer URL (optional)",
  reportNoteLabel: "Note (optional)",
  reportNoPii: "Do not include personal data (card numbers, names, or transactions).",
  reportSubmit: "Submit",
  reportSubmitting: "Submitting…",
  reportCancel: "Cancel",
  reportRequiredError: "Field and observed value are required.",
  reportSuccess: (id) => `Submitted (${id}) for review.`,
  failedDisclosure: (count, names) =>
    `${count} ${count === 1 ? "rate" : "rates"} did not meet conditions (${names})`,
  footerNote: "Curated HK card facts only — no ranking. Tap any tag for issuer terms.",
};

const ZH_HK: Messages = {
  brand: "TapClause",
  loading: "正在核對發卡機構條款…",
  errorPrefix: "未能計算簽賬回贈",
  emptyTitle: "沒有符合條件的比率",
  emptyBody: "是次簽賬沒有回傳適用比率。",
  seedAsOf: "核對截至",
  provenance: {
    "cited-seed": "已核對條款",
    "mixed-seed": "部分已核對",
    "synthetic-seed": "只供參考",
    "no-facts": "無紀錄",
  },
  outsideHk: "香港以外商戶",
  insideHk: "香港本地商戶",
  unknownTagsWarning: "未識別標籤：",
  unmatchedCheckedWarning: "未配對已核實排除項：",
  nonStackable: "不可疊加",
  illustrativeBadge: "只供參考",
  verifiedPrefix: "核對",
  unverified: "未核對",
  cardPageLink: "喺 TapClause 睇完整卡頁",
  sourceLinkTitle: "打開發卡機構官方條款",
  conditionStatus: {
    passed: "通過",
    applied: "已套用",
    failed: "未達門檻",
    unchecked: "需留意",
    caller_settled: "已確認",
    outside_window: "已過期",
  },
  termKind: {
    cap: "回贈上限",
    exclusion: "排除項目",
    fx_fee: "外幣手續費",
    min_spend: "最低簽賬",
    registration_required: "需登記",
    channel: "簽賬途徑",
    mcc: "商戶類別",
    quota: "名額限制",
    merchant_list: "指定商戶",
    geo: "地區限制",
    targeted: "特選客戶",
    eligibility: "資格限制",
    settlement: "結算貨幣",
  },
  termLoading: "正在載入條款原文…",
  termErrorPrefix: "未能載入條款",
  termClose: "收起",
  effectiveWindow: "有效期",
  reportButton: "回報過時資料",
  reportTitle: "回報過時或錯誤資料",
  reportTargetLabel: "對象卡／比率",
  reportFieldLabel: "欄位",
  reportClaimedLabel: "實際數值／內容",
  reportEvidenceLabel: "官方連結（選填）",
  reportNoteLabel: "備註（選填）",
  reportNoPii: "請勿填寫個人資料（卡號、姓名或交易紀錄）。",
  reportSubmit: "提交",
  reportSubmitting: "提交中…",
  reportCancel: "取消",
  reportRequiredError: "請填寫欄位及實際數值。",
  reportSuccess: (id) => `已提交回報（${id}），將由管理員審核。`,
  failedDisclosure: (count, names) => `${count} 項比率未符合條件（${names}）`,
  footerNote: "僅提供已核對香港信用卡事實，不作排名。點擊標籤可查發卡機構原文。",
};

export function messagesFor(locale: Locale): Messages {
  return locale === "zh-HK" ? ZH_HK : EN;
}

export function termKindLabel(kind: string, m: Messages): string {
  return m.termKind[kind] ?? kind.replace(/_/g, " ");
}
