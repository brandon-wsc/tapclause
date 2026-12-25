import type { SharedMessages } from "./i18n.js";
import { termKindLabel } from "./i18n.js";
import {
  isSafeHttpUrl,
  type Locale,
  type ProvenanceKind,
  type ReportDraft,
  type ReportOption,
  type TermLoadState,
  type TermRecord,
} from "./types.js";

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function provenanceClass(kind: ProvenanceKind): string {
  if (kind === "cited-seed") return "tc-badge tc-badge-cited";
  if (kind === "mixed-seed") return "tc-badge tc-badge-mixed";
  if (kind === "synthetic-seed") return "tc-badge tc-badge-synthetic";
  return "tc-badge tc-badge-nofacts";
}

export function renderLocaleSwitch(
  locale: Locale,
  onSelect: (next: Locale) => void,
): HTMLElement {
  const wrap = el("div", "tc-locale-switch");
  wrap.setAttribute("role", "group");

  const opts: [Locale, string][] = [
    ["en", "EN"],
    ["zh-HK", "繁中"],
  ];
  for (const [loc, label] of opts) {
    const active = locale === loc;
    const btn = el(
      "button",
      active ? "tc-locale-opt tc-locale-opt-active" : "tc-locale-opt",
      label,
    );
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(active));
    btn.addEventListener("click", () => {
      if (locale === loc) return;
      onSelect(loc);
    });
    wrap.append(btn);
  }
  return wrap;
}

export function renderHeader(opts: {
  provenance?: ProvenanceKind;
  seedAsOf?: string | null;
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  m: SharedMessages;
}): HTMLElement {
  const { provenance, seedAsOf, locale, onLocaleChange, m } = opts;
  const header = el("header", "tc-header");
  const left = el("div", "tc-brand-group");
  left.append(el("span", "tc-brand", m.brand));

  if (provenance) {
    left.append(el("span", provenanceClass(provenance), m.provenance[provenance]));
  }

  const right = el("div", "tc-header-right");
  if (seedAsOf) {
    right.append(el("span", "tc-seed-date", `${m.seedAsOf} ${seedAsOf}`));
  }
  right.append(renderLocaleSwitch(locale, onLocaleChange));

  header.append(left, right);
  return header;
}

export function renderVerifiedSource(
  verifiedAt: string | null,
  sourceUrl: string | null,
  opts: {
    canOpenLinks: boolean;
    openExternal: (url: string) => void;
    m: SharedMessages;
  },
): HTMLElement {
  const { canOpenLinks, openExternal, m } = opts;
  const text = verifiedAt ? `${m.verifiedPrefix} ${verifiedAt}` : m.unverified;
  if (canOpenLinks && isSafeHttpUrl(sourceUrl)) {
    const link = el("button", "tc-link", `${text} ↗`);
    link.type = "button";
    link.title = m.sourceLinkTitle;
    link.addEventListener("click", () => openExternal(sourceUrl));
    return link;
  }
  return el("span", undefined, text);
}

export function renderTermDrawer(opts: {
  title: string;
  loaded: TermLoadState | undefined;
  canOpenLinks: boolean;
  openExternal: (url: string) => void;
  onClose?: () => void;
  onReportTerm?: (term: TermRecord) => void;
  m: SharedMessages;
}): HTMLElement {
  const { title, loaded, canOpenLinks, openExternal, onClose, onReportTerm, m } =
    opts;
  const panel = el("div", "tc-term-panel");
  const head = el("div", "tc-term-head");
  const resolvedTitle =
    loaded?.status === "ready" ? termKindLabel(loaded.term.kind, m) : title;
  head.append(el("span", undefined, resolvedTitle));

  if (onClose) {
    const closeBtn = el("button", "tc-link", m.termClose);
    closeBtn.type = "button";
    closeBtn.addEventListener("click", onClose);
    head.append(closeBtn);
  }
  panel.append(head);

  if (!loaded || loaded.status === "loading") {
    panel.append(el("span", "tc-footer", m.termLoading));
    return panel;
  }
  if (loaded.status === "error") {
    panel.append(
      el("span", "tc-feedback-err", `${m.termErrorPrefix}: ${loaded.message}`),
    );
    return panel;
  }

  const { term } = loaded;
  panel.append(el("p", "tc-term-text", term.text));

  const meta = el("div", "tc-row-meta tc-term-meta");
  meta.append(
    renderVerifiedSource(term.last_verified_at, term.source_url, {
      canOpenLinks,
      openExternal,
      m,
    }),
  );
  if (term.effective_from || term.effective_to) {
    meta.append(
      el(
        "span",
        undefined,
        `${m.effectiveWindow} ${term.effective_from ?? "…"} → ${term.effective_to ?? "…"}`,
      ),
    );
  }
  if (term.illustrative) {
    meta.append(
      el("span", "tc-badge tc-badge-illustrative", m.illustrativeBadge),
    );
  }
  if (onReportTerm) {
    const rptBtn = el("button", "tc-link tc-term-report", m.reportTermButton);
    rptBtn.type = "button";
    rptBtn.addEventListener("click", () => onReportTerm(term));
    meta.append(rptBtn);
  }
  panel.append(meta);
  return panel;
}

export function buildReportArgs(draft: ReportDraft): Record<string, string> {
  const key =
    draft.targetKind === "card"
      ? "card_id"
      : draft.targetKind === "rate"
        ? "rate_id"
        : "term_id";
  const args: Record<string, string> = {
    [key]: draft.targetId,
    field: draft.field.trim(),
    claimed_value: draft.claimedValue.trim(),
  };
  if (draft.evidenceUrl.trim()) args.evidence_url = draft.evidenceUrl.trim();
  if (draft.note.trim()) args.note = draft.note.trim();
  return args;
}

export function renderReportPanel(opts: {
  draft: ReportDraft;
  options: readonly ReportOption[];
  onSubmit: (draft: ReportDraft) => void;
  onCancel: () => void;
  m: SharedMessages;
}): HTMLElement {
  const { draft, options, onSubmit, onCancel, m } = opts;
  const panel = el("div", "tc-report-form");
  panel.setAttribute("role", "region");
  panel.append(
    el("strong", undefined, m.reportTitle),
    el("p", "tc-footer", m.reportNoPii),
  );

  const disabled =
    draft.submitState === "submitting" || draft.submitState === "done";
  const grid = el("div", "tc-report-grid");

  const targetWrap = el("div", "tc-field");
  targetWrap.append(el("label", undefined, m.reportTargetLabel));

  const encodeOpt = (kind: ReportOption["kind"], id: string) =>
    `${kind}:${id}`;
  const currentKey = encodeOpt(draft.targetKind, draft.targetId);
  const allOptions: ReportOption[] = options.some(
    (o) => encodeOpt(o.kind, o.id) === currentKey,
  )
    ? [...options]
    : [
        {
          kind: draft.targetKind,
          id: draft.targetId,
          label: `${m.reportTargetKindLabel[draft.targetKind]}: ${draft.cardName}`,
        },
        ...options,
      ];

  const select = el("select", "tc-input");
  select.disabled = disabled;
  for (const item of allOptions) {
    const opt = el("option", undefined, item.label);
    const val = encodeOpt(item.kind, item.id);
    opt.value = val;
    opt.selected = val === currentKey;
    select.append(opt);
  }
  select.addEventListener("change", () => {
    const chosen = allOptions.find(
      (o) => encodeOpt(o.kind, o.id) === select.value,
    );
    if (!chosen) return;
    draft.targetKind = chosen.kind;
    draft.targetId = chosen.id;
    draft.cardName = chosen.label;
  });
  targetWrap.append(select);
  grid.append(targetWrap);

  const addField = (
    label: string,
    value: string,
    onChange: (v: string) => void,
    type = "text",
  ) => {
    const wrap = el("div", "tc-field");
    wrap.append(el("label", undefined, label));
    const input = el("input", "tc-input");
    input.type = type;
    input.value = value;
    input.disabled = disabled;
    input.addEventListener("input", () => onChange(input.value));
    wrap.append(input);
    grid.append(wrap);
  };

  addField(m.reportFieldLabel, draft.field, (v) => {
    draft.field = v;
  });
  addField(m.reportClaimedLabel, draft.claimedValue, (v) => {
    draft.claimedValue = v;
  });
  addField(
    m.reportEvidenceLabel,
    draft.evidenceUrl,
    (v) => {
      draft.evidenceUrl = v;
    },
    "url",
  );
  addField(m.reportNoteLabel, draft.note, (v) => {
    draft.note = v;
  });

  panel.append(grid);

  const actions = el("div", "tc-report-actions");
  // MCP Apps iframes omit allow-forms; use button[type="button"], never form submit.
  const submitBtn = el(
    "button",
    "tc-btn tc-btn-primary",
    draft.submitState === "submitting" ? m.reportSubmitting : m.reportSubmit,
  );
  submitBtn.type = "button";
  submitBtn.disabled = disabled;
  submitBtn.addEventListener("click", () => onSubmit(draft));

  const cancelBtn = el("button", "tc-btn", m.reportCancel);
  cancelBtn.type = "button";
  cancelBtn.addEventListener("click", onCancel);

  actions.append(submitBtn, cancelBtn);
  if (draft.feedback) {
    actions.append(
      el(
        "span",
        draft.submitState === "done" ? "tc-feedback-ok" : "tc-feedback-err",
        draft.feedback,
      ),
    );
  }
  panel.append(actions);
  return panel;
}
