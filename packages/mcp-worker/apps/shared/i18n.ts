import type {
  Locale,
  ProvenanceKind,
  ReportTargetKind,
  WaiverPolicy,
} from "./types.js";

export interface SharedMessages {
  brand: string;
  seedAsOf: string;
  provenance: Record<ProvenanceKind, string>;
  verifiedPrefix: string;
  unverified: string;
  cardPageLink: string;
  sourceLinkTitle: string;
  nonStackable: string;
  illustrativeBadge: string;
  termKind: Record<string, string>;
  termLoading: string;
  termErrorPrefix: string;
  termClose: string;
  effectiveWindow: string;
  reportButton: string;
  reportTermButton: string;
  reportTitle: string;
  reportTargetLabel: string;
  reportTargetKindLabel: Record<ReportTargetKind, string>;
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
  waiverPolicy: Record<WaiverPolicy, string>;
}

const SHARED_EN: SharedMessages = {
  brand: "TapClause",
  seedAsOf: "Verified",
  provenance: {
    "cited-seed": "Verified facts",
    "mixed-seed": "Mixed sources",
    "synthetic-seed": "Illustrative",
    "no-facts": "No facts",
  },
  verifiedPrefix: "Verified",
  unverified: "Unverified",
  cardPageLink: "Open TapClause card sheet",
  sourceLinkTitle: "Open issuer terms & conditions",
  nonStackable: "Non-stackable",
  illustrativeBadge: "Illustrative",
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
  reportTermButton: "Report this clause",
  reportTitle: "Report outdated fact",
  reportTargetLabel: "Target",
  reportTargetKindLabel: {
    card: "Card",
    rate: "Rate",
    term: "Clause",
  },
  reportFieldLabel: "Field",
  reportClaimedLabel: "Observed value",
  reportEvidenceLabel: "Issuer URL (optional)",
  reportNoteLabel: "Note (optional)",
  reportNoPii:
    "Do not include personal data (card numbers, names, or transactions).",
  reportSubmit: "Submit",
  reportSubmitting: "Submitting…",
  reportCancel: "Cancel",
  reportRequiredError: "Field and observed value are required.",
  reportSuccess: (id) => `Submitted (${id}) for review.`,
  waiverPolicy: {
    not_applicable: "No annual fee",
    first_year: "First year waived",
    spend_threshold: "Waived with spend threshold",
    conditional: "Conditional waiver",
    on_request: "Waived on request (reported)",
    none_known: "No known waiver",
    unknown: "Waiver unresearched",
  },
};

const SHARED_ZH_HK: SharedMessages = {
  brand: "TapClause",
  seedAsOf: "核對截至",
  provenance: {
    "cited-seed": "已核對條款",
    "mixed-seed": "部分已核對",
    "synthetic-seed": "只供參考",
    "no-facts": "無紀錄",
  },
  verifiedPrefix: "核對",
  unverified: "未核對",
  cardPageLink: "喺 TapClause 睇完整卡頁",
  sourceLinkTitle: "打開發卡機構官方條款",
  nonStackable: "不可疊加",
  illustrativeBadge: "只供參考",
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
  reportTermButton: "回報此條款",
  reportTitle: "回報過時或錯誤資料",
  reportTargetLabel: "對象",
  reportTargetKindLabel: {
    card: "信用卡",
    rate: "比率",
    term: "條款",
  },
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
  waiverPolicy: {
    not_applicable: "免年費",
    first_year: "首年免年費",
    spend_threshold: "簽賬達標免年費",
    conditional: "符合條件免年費",
    on_request: "可申請豁免（用戶回報）",
    none_known: "未見豁免方法",
    unknown: "豁免政策未核實",
  },
};

export function sharedMessagesFor(locale: Locale): SharedMessages {
  return locale === "zh-HK" ? SHARED_ZH_HK : SHARED_EN;
}

export function termKindLabel(
  kind: string,
  m: Pick<SharedMessages, "termKind">,
): string {
  return m.termKind[kind] ?? kind.replace(/_/g, " ");
}

export function waiverPolicyLabel(
  policy: WaiverPolicy,
  m: Pick<SharedMessages, "waiverPolicy">,
): string {
  return m.waiverPolicy[policy] ?? policy.replace(/_/g, " ");
}
