import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
  type McpUiHostContext,
} from "@modelcontextprotocol/ext-apps";
import {
  buildReportArgs,
  el,
  renderHeader,
  renderReportPanel,
  renderTermDrawer,
  renderVerifiedSource,
} from "../shared/ui.js";
import { messagesFor, termKindLabel, type Messages } from "./i18n.js";
import {
  actionableConditions,
  cardUrl,
  exclusiveGroupKey,
  formatHkd,
  formatRateDisplay,
  isSafeHttpUrl,
  parseReportResult,
  parseScorePayload,
  parseTermPayload,
  partitionCandidates,
  resolveLocale,
  sharedExclusiveGroups,
  type CandidateRow,
  type ConditionItem,
  type Locale,
  type ReportDraft,
  type ReportOption,
  type ScorePayload,
  type ScoreSuccess,
  type TermLoadState,
  type TermRecord,
} from "./model.js";

interface ViewState {
  locale: Locale;
  localePinned: boolean;
  canServerTools: boolean;
  canOpenLinks: boolean;
  payload: ScorePayload | null;
  showFailed: boolean;
  expandedTerms: Map<string, string>;
  termCache: Map<string, TermLoadState>;
  report: ReportDraft | null;
}

const state: ViewState = {
  locale: "en",
  localePinned: false,
  canServerTools: false,
  canOpenLinks: false,
  payload: null,
  showFailed: false,
  expandedTerms: new Map(),
  termCache: new Map(),
  report: null,
};

const app = new App({ name: "tapclause-score-view", version: "1.0.0" }, {});

function openExternal(url: string): void {
  if (!state.canOpenLinks || !isSafeHttpUrl(url)) return;
  void app.openLink({ url }).catch(() => undefined);
}

function renderSpendStrip(data: ScoreSuccess, m: Messages): HTMLElement {
  const strip = el("div", "tc-spend-strip");
  const amountText =
    data.currency === "HKD" || data.fx_rate === null
      ? `${formatHkd(data.amount_hkd)} (${data.currency})`
      : `${formatHkd(data.amount_hkd)} (${data.currency}, FX ${data.fx_rate})`;
  strip.append(el("span", "tc-spend-amount", amountText));

  const parts: string[] = [];
  if (data.merchant_outside_hk !== null) {
    parts.push(data.merchant_outside_hk ? m.outsideHk : m.insideHk);
  }
  if (data.tag_ids.length > 0) parts.push(data.tag_ids.join(" · "));
  if (data.merchant_checked) parts.push(data.merchant_checked);
  parts.push(data.as_of);

  for (const part of parts) {
    strip.append(el("span", "tc-sep", "·"), el("span", undefined, part));
  }
  return strip;
}

function renderWarnings(data: ScoreSuccess, m: Messages): HTMLElement[] {
  const warnings: HTMLElement[] = [];
  if (data.unknown_tag_ids && data.unknown_tag_ids.length > 0) {
    warnings.push(
      el(
        "div",
        "tc-warning",
        `${m.unknownTagsWarning} ${data.unknown_tag_ids.join(", ")}`,
      ),
    );
  }
  if (
    data.unmatched_checked_exclusions &&
    data.unmatched_checked_exclusions.length > 0
  ) {
    warnings.push(
      el(
        "div",
        "tc-warning",
        `${m.unmatchedCheckedWarning} ${data.unmatched_checked_exclusions.join(", ")}`,
      ),
    );
  }
  return warnings;
}

async function fetchTerm(termId: string): Promise<void> {
  state.termCache.set(termId, { status: "loading" });
  renderAll();
  try {
    const res = await app.callServerTool({
      name: "get_term",
      arguments: { id: termId },
    });
    const parsed = parseTermPayload(res.structuredContent, res.content);
    if (parsed.ok) {
      state.termCache.set(termId, { status: "ready", term: parsed.term });
    } else {
      state.termCache.set(termId, { status: "error", message: parsed.message });
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    state.termCache.set(termId, { status: "error", message: msg });
  }
  renderAll();
}

function toggleTerm(rateId: string, termId: string): void {
  if (!state.canServerTools) return;
  if (state.expandedTerms.get(rateId) === termId) {
    state.expandedTerms.delete(rateId);
    renderAll();
    return;
  }
  state.expandedTerms.set(rateId, termId);
  const cached = state.termCache.get(termId);
  if (!cached || cached.status === "error") {
    void fetchTerm(termId);
    return;
  }
  renderAll();
}

function toggleFooterReport(candidates: CandidateRow[]): void {
  if (!state.canServerTools || candidates.length === 0) return;
  if (state.report) {
    state.report = null;
    renderAll();
    return;
  }
  const first = candidates[0];
  state.report = {
    targetKind: "rate",
    targetId: first.rate_id,
    cardName: first.card_name,
    field: "value",
    claimedValue: "",
    evidenceUrl: "",
    note: "",
    submitState: "idle",
  };
  renderAll();
}

function openTermReport(cardName: string, term: TermRecord, m: Messages): void {
  if (!state.canServerTools) return;
  state.report = {
    targetKind: "term",
    targetId: term.id,
    cardName: `${cardName} · ${termKindLabel(term.kind, m)}`,
    field: "text",
    claimedValue: "",
    evidenceUrl: "",
    note: "",
    submitState: "idle",
  };
  renderAll();
}

async function submitReport(draft: ReportDraft, m: Messages): Promise<void> {
  if (!draft.field.trim() || !draft.claimedValue.trim()) {
    draft.submitState = "error";
    draft.feedback = m.reportRequiredError;
    renderAll();
    return;
  }
  draft.submitState = "submitting";
  draft.feedback = undefined;
  renderAll();

  try {
    const res = await app.callServerTool({
      name: "report_issue",
      arguments: buildReportArgs(draft),
    });
    const parsed = parseReportResult(res.structuredContent, res.content);
    if (parsed.ok) {
      draft.submitState = "done";
      draft.feedback = m.reportSuccess(parsed.reportId);
    } else {
      draft.submitState = "error";
      draft.feedback = parsed.message;
    }
  } catch (err) {
    draft.submitState = "error";
    draft.feedback = err instanceof Error ? err.message : String(err);
  }
  renderAll();
}

function renderConditionPill(
  rateId: string,
  cond: ConditionItem,
  m: Messages,
): HTMLElement {
  const active = state.expandedTerms.get(rateId) === cond.term_id;
  const cls = `tc-pill tc-pill-${cond.status}${active ? " tc-pill-active" : ""}`;
  const kindText = termKindLabel(cond.kind, m);
  const label = `${kindText} · ${m.conditionStatus[cond.status]}`;

  if (state.canServerTools) {
    const btn = el("button", cls, label);
    btn.type = "button";
    btn.addEventListener("click", () => toggleTerm(rateId, cond.term_id));
    return btn;
  }
  return el("span", cls, label);
}

function renderCandidateRow(
  row: CandidateRow,
  isFailed: boolean,
  sharedGroups: Set<string>,
  m: Messages,
): HTMLElement {
  const item = el("article", isFailed ? "tc-row tc-row-failed" : "tc-row");

  const top = el("div", "tc-row-top");
  const nameGroup = el("div", "tc-card-name-group");
  if (state.canOpenLinks) {
    const nameBtn = el("button", "tc-link tc-card-name-link", row.card_name);
    nameBtn.type = "button";
    nameBtn.title = m.cardPageLink;
    nameBtn.addEventListener("click", () => openExternal(cardUrl(row.card_id)));
    nameGroup.append(nameBtn);
  } else {
    nameGroup.append(el("span", "tc-card-name", row.card_name));
  }

  if (
    row.exclusive_group &&
    sharedGroups.has(exclusiveGroupKey(row.card_id, row.exclusive_group))
  ) {
    nameGroup.append(el("span", "tc-badge tc-badge-neutral", m.nonStackable));
  }
  if (row.illustrative) {
    nameGroup.append(
      el("span", "tc-badge tc-badge-illustrative", m.illustrativeBadge),
    );
  }

  const metrics = el("div", "tc-metrics");
  metrics.append(
    el("span", "tc-rate-val", formatRateDisplay(row.value, row.kind, row.unit)),
    el(
      "span",
      row.calculated_rebate_hkd === null
        ? "tc-rebate-val tc-rebate-null"
        : "tc-rebate-val",
      formatHkd(row.calculated_rebate_hkd),
    ),
  );
  top.append(nameGroup, metrics);
  item.append(top);

  const bottom = el("div", "tc-row-bottom");
  const pillsToShow = actionableConditions(row.conditions, isFailed);
  if (pillsToShow.length > 0) {
    const pills = el("div", "tc-pills");
    for (const cond of pillsToShow) {
      pills.append(renderConditionPill(row.rate_id, cond, m));
    }
    bottom.append(pills);
  }

  const meta = el("div", "tc-row-meta");
  meta.append(
    renderVerifiedSource(row.last_verified_at, row.source_url, {
      canOpenLinks: state.canOpenLinks,
      openExternal,
      m,
    }),
  );
  bottom.append(meta);
  item.append(bottom);

  const expandedTermId = state.expandedTerms.get(row.rate_id);
  if (expandedTermId) {
    const cond = row.conditions.find((c) => c.term_id === expandedTermId);
    item.append(
      renderTermDrawer({
        title: termKindLabel(cond?.kind ?? "term", m),
        loaded: state.termCache.get(expandedTermId),
        canOpenLinks: state.canOpenLinks,
        openExternal,
        onClose: () => {
          state.expandedTerms.delete(row.rate_id);
          renderAll();
        },
        onReportTerm: state.canServerTools
          ? (term) => openTermReport(row.card_name, term, m)
          : undefined,
        m,
      }),
    );
  }
  return item;
}

function renderFailedDisclosure(
  failed: CandidateRow[],
  sharedGroups: Set<string>,
  m: Messages,
): HTMLElement {
  const section = el("section", "tc-failed-section");
  const names = [...new Set(failed.map((r) => r.card_name))].join(", ");
  const arrow = state.showFailed ? "▾" : "▸";
  const toggle = el(
    "button",
    "tc-disclosure-toggle",
    `${arrow} ${m.failedDisclosure(failed.length, names)}`,
  );
  toggle.type = "button";
  toggle.addEventListener("click", () => {
    state.showFailed = !state.showFailed;
    renderAll();
  });
  section.append(toggle);

  if (state.showFailed) {
    const list = el("div", "tc-list");
    for (const row of failed) {
      list.append(renderCandidateRow(row, true, sharedGroups, m));
    }
    section.append(list);
  }
  return section;
}

function renderFooter(candidates: CandidateRow[], m: Messages): HTMLElement {
  const bar = el("footer", "tc-footer-bar");
  bar.append(el("p", "tc-footer", m.footerNote));

  if (state.canServerTools && candidates.length > 0) {
    const rptBtn = el("button", "tc-link", m.reportButton);
    rptBtn.type = "button";
    rptBtn.addEventListener("click", () => toggleFooterReport(candidates));
    bar.append(rptBtn);
  }
  return bar;
}

function buildReportOptions(candidates: CandidateRow[]): ReportOption[] {
  return candidates.map((row) => ({
    kind: "rate",
    id: row.rate_id,
    label: `${row.card_name} (${formatRateDisplay(row.value, row.kind, row.unit)})`,
  }));
}

function renderAll(): void {
  const root = document.getElementById("app");
  if (!root) return;
  const m = messagesFor(state.locale);
  root.replaceChildren();
  root.className = "tc-root";

  root.append(
    renderHeader({
      provenance:
        state.payload?.ok === true ? state.payload.provenance.kind : undefined,
      seedAsOf: state.payload?.seed_as_of,
      locale: state.locale,
      onLocaleChange: (next) => {
        state.locale = next;
        state.localePinned = true;
        renderAll();
      },
      m,
    }),
  );

  if (!state.payload) {
    root.append(el("div", "tc-loading", m.loading));
    return;
  }

  if (!state.payload.ok) {
    const detail = state.payload.detail ? ` — ${state.payload.detail}` : "";
    root.append(
      el(
        "div",
        "tc-error-box",
        `${m.errorPrefix}: ${state.payload.error}${detail}`,
      ),
    );
    return;
  }

  root.append(renderSpendStrip(state.payload, m));
  for (const warn of renderWarnings(state.payload, m)) {
    root.append(warn);
  }

  const { eligible, failed } = partitionCandidates(state.payload.candidates);
  const sharedGroups = sharedExclusiveGroups(eligible);

  if (eligible.length === 0) {
    const empty = el("div", "tc-empty");
    empty.append(
      el("strong", undefined, m.emptyTitle),
      document.createTextNode(` · ${m.emptyBody}`),
    );
    root.append(empty);
  } else {
    const list = el("div", "tc-list");
    for (const row of eligible) {
      list.append(renderCandidateRow(row, false, sharedGroups, m));
    }
    root.append(list);
  }

  if (failed.length > 0) {
    root.append(renderFailedDisclosure(failed, sharedGroups, m));
  }

  root.append(renderFooter(state.payload.candidates, m));

  if (state.report) {
    root.append(
      renderReportPanel({
        draft: state.report,
        options: buildReportOptions(state.payload.candidates),
        onSubmit: (draft) => {
          void submitReport(draft, m);
        },
        onCancel: () => {
          state.report = null;
          renderAll();
        },
        m,
      }),
    );
  }
}

function applyHostContext(ctx: McpUiHostContext | undefined): void {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (!state.localePinned && typeof ctx.locale === "string") {
    state.locale = resolveLocale(ctx.locale);
  }
}

app.ontoolinput = () => {
  state.payload = null;
  state.showFailed = false;
  state.expandedTerms.clear();
  state.report = null;
  renderAll();
};

app.ontoolresult = (params) => {
  state.showFailed = false;
  state.expandedTerms.clear();
  state.report = null;
  const parsed = parseScorePayload(params.structuredContent, params.content);
  state.payload = parsed ?? { ok: false, error: "invalid_payload" };
  renderAll();
};

app.onhostcontextchanged = (ctx) => {
  applyHostContext(ctx);
  renderAll();
};

renderAll();

void app
  .connect()
  .then(() => {
    const caps = app.getHostCapabilities();
    state.canServerTools = Boolean(caps?.serverTools);
    state.canOpenLinks = Boolean(caps?.openLinks);
    applyHostContext(app.getHostContext());
    renderAll();
  })
  .catch(() => {
    renderAll();
  });
