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
import {
  messagesFor,
  termKindLabel,
  waiverPolicyLabel,
  type CardViewMessages,
} from "./i18n.js";
import {
  cardUrl,
  exclusiveGroupKey,
  feeSummaryState,
  formatHkd,
  formatRateDisplay,
  isSafeHttpUrl,
  parseCardViewPayload,
  parseGetCardResult,
  parseReportResult,
  parseTermPayload,
  partitionByWindow,
  resolveLocale,
  sharedExclusiveGroups,
  todayHkDate,
  type CardBundleRecord,
  type CardCandidatePointer,
  type CardFeeRow,
  type CardLoadState,
  type CardRateRow,
  type CardViewPayload,
  type Locale,
  type ReportDraft,
  type ReportOption,
  type TermLoadState,
  type TermRecord,
} from "./model.js";

interface ViewState {
  locale: Locale;
  localePinned: boolean;
  canServerTools: boolean;
  canOpenLinks: boolean;
  payload: CardViewPayload | null;
  expandedCards: Set<string>;
  expandedRateTerms: Set<string>;
  expandedMatchedTerms: Set<string>;
  expandedInactive: Set<string>;
  termCache: Map<string, TermLoadState>;
  cardCache: Map<string, CardLoadState>;
  report: ReportDraft | null;
}

const state: ViewState = {
  locale: "en",
  localePinned: false,
  canServerTools: false,
  canOpenLinks: false,
  payload: null,
  expandedCards: new Set(),
  expandedRateTerms: new Set(),
  expandedMatchedTerms: new Set(),
  expandedInactive: new Set(),
  termCache: new Map(),
  cardCache: new Map(),
  report: null,
};

const app = new App({ name: "tapclause-card-view", version: "1.0.0" }, {});

function openExternal(url: string): void {
  if (!state.canOpenLinks || !isSafeHttpUrl(url)) return;
  void app.openLink({ url }).catch(() => undefined);
}

function effectiveDateFor(payload: CardViewPayload): string {
  if (payload.kind !== "error" && payload.as_of) return payload.as_of;
  return todayHkDate();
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

function ensureTermsLoaded(termIds: readonly string[]): void {
  if (!state.canServerTools) return;
  for (const termId of termIds) {
    const cached = state.termCache.get(termId);
    if (!cached || cached.status === "error") {
      void fetchTerm(termId);
    }
  }
}

async function fetchCard(cardId: string): Promise<void> {
  state.cardCache.set(cardId, { status: "loading" });
  renderAll();
  try {
    const res = await app.callServerTool({
      name: "get_card",
      arguments: { id: cardId },
    });
    const parsed = parseGetCardResult(res.structuredContent, res.content);
    if (parsed.ok) {
      state.cardCache.set(cardId, { status: "ready", bundle: parsed.bundle });
    } else {
      state.cardCache.set(cardId, { status: "error", message: parsed.message });
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    state.cardCache.set(cardId, { status: "error", message: msg });
  }
  renderAll();
}

function toggleCardExpand(cardId: string, lazyLoad: boolean): void {
  if (state.expandedCards.has(cardId)) {
    state.expandedCards.delete(cardId);
    renderAll();
    return;
  }
  state.expandedCards.add(cardId);
  if (lazyLoad && state.canServerTools) {
    const cached = state.cardCache.get(cardId);
    if (!cached || cached.status === "error") {
      void fetchCard(cardId);
      return;
    }
  }
  renderAll();
}

function toggleRateTerms(rateId: string, termIds: readonly string[]): void {
  if (!state.canServerTools) return;
  if (state.expandedRateTerms.has(rateId)) {
    state.expandedRateTerms.delete(rateId);
    renderAll();
    return;
  }
  state.expandedRateTerms.add(rateId);
  ensureTermsLoaded(termIds);
  renderAll();
}

function toggleMatchedTerms(cardId: string, termIds: readonly string[]): void {
  if (!state.canServerTools) return;
  if (state.expandedMatchedTerms.has(cardId)) {
    state.expandedMatchedTerms.delete(cardId);
    renderAll();
    return;
  }
  state.expandedMatchedTerms.add(cardId);
  ensureTermsLoaded(termIds);
  renderAll();
}

function buildReportOptions(m: CardViewMessages): ReportOption[] {
  if (!state.payload || state.payload.kind === "error") return [];
  const options: ReportOption[] = [];
  if (state.payload.kind === "cards") {
    for (const bundle of state.payload.cards) {
      options.push({
        kind: "card",
        id: bundle.card.id,
        label: `${m.reportTargetKindLabel.card}: ${bundle.card.name}`,
      });
      for (const rate of bundle.rates) {
        const rateText = formatRateDisplay(rate.value, rate.kind, rate.unit);
        options.push({
          kind: "rate",
          id: rate.rate_id,
          label: `${m.reportTargetKindLabel.rate}: ${bundle.card.name} (${rateText})`,
        });
      }
    }
    return options;
  }

  for (const cand of state.payload.candidates) {
    const loaded = state.cardCache.get(cand.card_id);
    if (loaded?.status === "ready") {
      const { bundle } = loaded;
      options.push({
        kind: "card",
        id: bundle.card.id,
        label: `${m.reportTargetKindLabel.card}: ${bundle.card.name}`,
      });
      for (const rate of bundle.rates) {
        const rateText = formatRateDisplay(rate.value, rate.kind, rate.unit);
        options.push({
          kind: "rate",
          id: rate.rate_id,
          label: `${m.reportTargetKindLabel.rate}: ${bundle.card.name} (${rateText})`,
        });
      }
    } else {
      options.push({
        kind: "card",
        id: cand.card_id,
        label: `${m.reportTargetKindLabel.card}: ${cand.card_id}`,
      });
    }
  }
  return options;
}

function toggleFooterReport(options: readonly ReportOption[]): void {
  if (!state.canServerTools || options.length === 0) return;
  if (state.report) {
    state.report = null;
    renderAll();
    return;
  }
  const first = options[0];
  state.report = {
    targetKind: first.kind,
    targetId: first.id,
    cardName: first.label,
    field: "annual_fee",
    claimedValue: "",
    evidenceUrl: "",
    note: "",
    submitState: "idle",
  };
  renderAll();
}

function openTermReport(
  cardLabel: string,
  term: TermRecord,
  m: CardViewMessages,
): void {
  if (!state.canServerTools) return;
  state.report = {
    targetKind: "term",
    targetId: term.id,
    cardName: `${cardLabel} · ${termKindLabel(term.kind, m)}`,
    field: "text",
    claimedValue: "",
    evidenceUrl: "",
    note: "",
    submitState: "idle",
  };
  renderAll();
}

async function submitReport(
  draft: ReportDraft,
  m: CardViewMessages,
): Promise<void> {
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

function renderSearchContext(
  payload: Exclude<CardViewPayload, { kind: "error" }>,
): HTMLElement | null {
  const parts: string[] = [];
  if (payload.query) parts.push(`“${payload.query}”`);
  if (payload.filters?.issuer) parts.push(payload.filters.issuer);
  if (payload.filters?.tag_id) parts.push(payload.filters.tag_id);
  if (payload.as_of) parts.push(payload.as_of);
  if (parts.length === 0) return null;

  const strip = el("div", "tc-context-strip");
  for (let i = 0; i < parts.length; i += 1) {
    if (i > 0) strip.append(el("span", "tc-sep", "·"));
    strip.append(
      el("span", i === 0 && payload.query ? "tc-query-text" : undefined, parts[i]),
    );
  }
  return strip;
}

function renderWarnings(
  payload: Exclude<CardViewPayload, { kind: "error" }>,
  m: CardViewMessages,
): HTMLElement[] {
  const nodes: HTMLElement[] = [];
  if (payload.unknownTagId) {
    nodes.push(el("div", "tc-warning", m.unknownTagWarning(payload.unknownTagId)));
  }
  if (payload.degradedArms.length > 0) {
    nodes.push(
      el("div", "tc-warning", m.degradedWarning(payload.degradedArms.join(", "))),
    );
  }
  return nodes;
}

function renderFeeSummaryPill(
  activeFees: readonly CardFeeRow[],
  totalFeeCount: number,
  m: CardViewMessages,
): HTMLElement {
  const summary = feeSummaryState(activeFees, totalFeeCount);
  if (summary.state === "not_researched") {
    return el("span", "tc-badge tc-badge-neutral", m.feeNotResearched);
  }
  if (summary.state === "out_of_window") {
    return el("span", "tc-badge tc-badge-neutral", m.feeOutOfWindow);
  }
  if (summary.state === "no_fee") {
    return el("span", "tc-badge tc-badge-cited", m.noAnnualFee);
  }
  const label =
    summary.primaryFeeHkd !== null
      ? m.feePerYear(formatHkd(summary.primaryFeeHkd))
      : m.feeAmountUnresearched;
  return el("span", "tc-badge tc-badge-neutral", label);
}

function renderTermListDrawers(
  termIds: readonly string[],
  cardLabel: string,
  onCloseAll: () => void,
  m: CardViewMessages,
): HTMLElement {
  const wrap = el("div", "tc-term-stack");
  termIds.forEach((termId, idx) => {
    wrap.append(
      renderTermDrawer({
        title: m.reportTargetKindLabel.term,
        loaded: state.termCache.get(termId),
        canOpenLinks: state.canOpenLinks,
        openExternal,
        onClose: idx === 0 ? onCloseAll : undefined,
        onReportTerm: state.canServerTools
          ? (term) => openTermReport(cardLabel, term, m)
          : undefined,
        m,
      }),
    );
  });
  return wrap;
}

function renderRateRow(
  rate: CardRateRow,
  sharedGroups: Set<string>,
  cardName: string,
  showWindow: boolean,
  m: CardViewMessages,
): HTMLElement {
  const row = el("div", "tc-rate-row");

  const top = el("div", "tc-rate-top");
  const left = el("div", "tc-rate-left");
  left.append(
    el(
      "span",
      "tc-rate-figure",
      formatRateDisplay(rate.value, rate.kind, rate.unit),
    ),
  );

  if (rate.tag_ids.length > 0) {
    const tags = el("div", "tc-pills");
    for (const tag of rate.tag_ids) {
      tags.append(el("span", "tc-pill tc-pill-neutral", tag));
    }
    left.append(tags);
  }

  if (
    rate.exclusive_group &&
    sharedGroups.has(exclusiveGroupKey(rate.card_id, rate.exclusive_group))
  ) {
    left.append(el("span", "tc-badge tc-badge-neutral", m.nonStackable));
  }
  if (rate.illustrative) {
    left.append(
      el("span", "tc-badge tc-badge-illustrative", m.illustrativeBadge),
    );
  }

  const meta = el("div", "tc-row-meta");
  if (showWindow && (rate.effective_from || rate.effective_to)) {
    meta.append(
      el(
        "span",
        undefined,
        `${m.effectiveWindow} ${rate.effective_from ?? "…"} → ${rate.effective_to ?? "…"}`,
      ),
    );
  }
  meta.append(
    renderVerifiedSource(rate.last_verified_at, rate.source_url, {
      canOpenLinks: state.canOpenLinks,
      openExternal,
      m,
    }),
  );

  if (rate.term_ids.length > 0 && state.canServerTools) {
    const expanded = state.expandedRateTerms.has(rate.rate_id);
    const btn = el(
      "button",
      `tc-pill tc-pill-neutral${expanded ? " tc-pill-active" : ""}`,
      m.termsButton(rate.term_ids.length),
    );
    btn.type = "button";
    btn.setAttribute("aria-expanded", String(expanded));
    btn.addEventListener("click", () =>
      toggleRateTerms(rate.rate_id, rate.term_ids),
    );
    meta.append(btn);
  }

  top.append(left, meta);
  row.append(top);

  if (rate.term_ids.length > 0 && state.expandedRateTerms.has(rate.rate_id)) {
    row.append(
      renderTermListDrawers(
        rate.term_ids,
        cardName,
        () => {
          state.expandedRateTerms.delete(rate.rate_id);
          renderAll();
        },
        m,
      ),
    );
  }

  return row;
}

function renderFeeRow(
  fee: CardFeeRow,
  showWindow: boolean,
  m: CardViewMessages,
): HTMLElement {
  const row = el("div", "tc-fee-row");

  const top = el("div", "tc-fee-top");
  const left = el("div", "tc-card-name-group");
  const isNoFee = fee.fee_hkd === 0 && fee.waiver_policy === "not_applicable";
  const amountLabel = isNoFee
    ? formatHkd(0)
    : fee.fee_hkd !== null
      ? m.feePerYear(formatHkd(fee.fee_hkd))
      : m.feeAmountUnresearched;
  left.append(el("span", "tc-fee-amount", amountLabel));
  left.append(
    el(
      "span",
      isNoFee ? "tc-badge tc-badge-cited" : "tc-badge tc-badge-neutral",
      isNoFee ? m.noAnnualFee : waiverPolicyLabel(fee.waiver_policy, m),
    ),
  );
  if (fee.illustrative) {
    left.append(
      el("span", "tc-badge tc-badge-illustrative", m.illustrativeBadge),
    );
  }

  const meta = el("div", "tc-row-meta");
  if (showWindow && (fee.effective_from || fee.effective_to)) {
    meta.append(
      el(
        "span",
        undefined,
        `${m.effectiveWindow} ${fee.effective_from ?? "…"} → ${fee.effective_to ?? "…"}`,
      ),
    );
  }
  meta.append(
    renderVerifiedSource(fee.last_verified_at, fee.source_url, {
      canOpenLinks: state.canOpenLinks,
      openExternal,
      m,
    }),
  );
  if (state.canOpenLinks && isSafeHttpUrl(fee.waiver_source_url)) {
    const waiverUrl = fee.waiver_source_url;
    const wLink = el("button", "tc-link", m.waiverSourceLink);
    wLink.type = "button";
    wLink.addEventListener("click", () => openExternal(waiverUrl));
    meta.append(wLink);
  }

  top.append(left, meta);
  row.append(top);

  if (fee.text) {
    row.append(el("p", "tc-fee-text", fee.text));
  }
  return row;
}

function renderFeeSection(
  activeFees: readonly CardFeeRow[],
  totalFeeCount: number,
  m: CardViewMessages,
): HTMLElement {
  const section = el("div", "tc-sheet-section");
  section.append(el("h3", "tc-section-title", m.feesHeading));

  const summary = feeSummaryState(activeFees, totalFeeCount);
  if (summary.state === "not_researched") {
    const box = el("div", "tc-fee-unresearched");
    box.append(
      el("span", "tc-badge tc-badge-neutral", m.feeNotResearched),
      el("span", "tc-footer", m.feeNotResearchedHint),
    );
    section.append(box);
    return section;
  }
  if (summary.state === "out_of_window") {
    const box = el("div", "tc-fee-unresearched");
    box.append(
      el("span", "tc-badge tc-badge-neutral", m.feeOutOfWindow),
      el("span", "tc-footer", m.feeOutOfWindowHint),
    );
    section.append(box);
    return section;
  }

  const list = el("div", "tc-fee-list");
  const rows = summary.state === "no_fee" ? [summary.fee] : summary.fees;
  for (const fee of rows) {
    list.append(renderFeeRow(fee, false, m));
  }
  section.append(list);
  return section;
}

function renderCardSheet(
  bundle: CardBundleRecord,
  effectiveDate: string,
  opts: {
    showHeader: boolean;
    matchedTermIds?: readonly string[];
  },
  m: CardViewMessages,
): HTMLElement {
  const sheet = el("div", "tc-sheet");
  const matchedIds =
    opts.matchedTermIds ?? bundle.matched_evidence?.matched_term_ids ?? [];

  if (opts.showHeader) {
    const head = el("div", "tc-sheet-head");
    const titleGroup = el("div", "tc-card-name-group");
    if (state.canOpenLinks) {
      const nameBtn = el("button", "tc-link tc-card-name-link", bundle.card.name);
      nameBtn.type = "button";
      nameBtn.title = m.cardPageLink;
      nameBtn.addEventListener("click", () =>
        openExternal(cardUrl(bundle.card.id)),
      );
      titleGroup.append(nameBtn);
    } else {
      titleGroup.append(el("span", "tc-card-name", bundle.card.name));
    }
    titleGroup.append(
      el(
        "span",
        "tc-card-sub",
        `${bundle.card.issuer} · ${bundle.card.network}`,
      ),
    );
    head.append(titleGroup);

    if (matchedIds.length > 0 && state.canServerTools) {
      const expanded = state.expandedMatchedTerms.has(bundle.card.id);
      const mBtn = el(
        "button",
        `tc-pill tc-pill-neutral${expanded ? " tc-pill-active" : ""}`,
        m.matchedTermsButton(matchedIds.length),
      );
      mBtn.type = "button";
      mBtn.setAttribute("aria-expanded", String(expanded));
      mBtn.addEventListener("click", () =>
        toggleMatchedTerms(bundle.card.id, matchedIds),
      );
      head.append(mBtn);
    }
    sheet.append(head);
  } else if (state.canOpenLinks || (matchedIds.length > 0 && state.canServerTools)) {
    const subBar = el("div", "tc-sheet-subbar");
    if (state.canOpenLinks) {
      const pageLink = el("button", "tc-link", `${m.cardPageLink} ↗`);
      pageLink.type = "button";
      pageLink.addEventListener("click", () =>
        openExternal(cardUrl(bundle.card.id)),
      );
      subBar.append(pageLink);
    }
    if (matchedIds.length > 0 && state.canServerTools) {
      const expanded = state.expandedMatchedTerms.has(bundle.card.id);
      const mBtn = el(
        "button",
        `tc-pill tc-pill-neutral${expanded ? " tc-pill-active" : ""}`,
        m.matchedTermsButton(matchedIds.length),
      );
      mBtn.type = "button";
      mBtn.setAttribute("aria-expanded", String(expanded));
      mBtn.addEventListener("click", () =>
        toggleMatchedTerms(bundle.card.id, matchedIds),
      );
      subBar.append(mBtn);
    }
    sheet.append(subBar);
  }

  if (matchedIds.length > 0 && state.expandedMatchedTerms.has(bundle.card.id)) {
    sheet.append(
      renderTermListDrawers(
        matchedIds,
        bundle.card.name,
        () => {
          state.expandedMatchedTerms.delete(bundle.card.id);
          renderAll();
        },
        m,
      ),
    );
  }

  const { active: activeRates, inactive: inactiveRates } = partitionByWindow(
    bundle.rates,
    effectiveDate,
  );
  const { active: activeFees, inactive: inactiveFees } = partitionByWindow(
    bundle.fees,
    effectiveDate,
  );

  const ratesSection = el("div", "tc-sheet-section");
  ratesSection.append(el("h3", "tc-section-title", m.ratesHeading));
  if (activeRates.length === 0) {
    ratesSection.append(el("p", "tc-footer", m.noActiveRates));
  } else {
    const sharedGroups = sharedExclusiveGroups(activeRates);
    const rateList = el("div", "tc-rate-list");
    for (const rate of activeRates) {
      rateList.append(
        renderRateRow(rate, sharedGroups, bundle.card.name, false, m),
      );
    }
    ratesSection.append(rateList);
  }
  sheet.append(ratesSection);

  sheet.append(renderFeeSection(activeFees, bundle.fees.length, m));

  if (inactiveRates.length > 0 || inactiveFees.length > 0) {
    const inactiveWrap = el("div", "tc-inactive-section");
    const open = state.expandedInactive.has(bundle.card.id);
    const arrow = open ? "▾" : "▸";
    const toggle = el(
      "button",
      "tc-disclosure-toggle",
      `${arrow} ${m.inactiveDisclosure(inactiveRates.length, inactiveFees.length)}`,
    );
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.addEventListener("click", () => {
      if (open) {
        state.expandedInactive.delete(bundle.card.id);
      } else {
        state.expandedInactive.add(bundle.card.id);
      }
      renderAll();
    });
    inactiveWrap.append(toggle);

    if (open) {
      const box = el("div", "tc-inactive-body");
      if (inactiveRates.length > 0) {
        box.append(el("div", "tc-section-title", m.inactiveRatesLabel));
        const sharedInactive = sharedExclusiveGroups(inactiveRates);
        const list = el("div", "tc-rate-list");
        for (const rate of inactiveRates) {
          list.append(
            renderRateRow(rate, sharedInactive, bundle.card.name, true, m),
          );
        }
        box.append(list);
      }
      if (inactiveFees.length > 0) {
        box.append(el("div", "tc-section-title", m.inactiveFeesLabel));
        const list = el("div", "tc-fee-list");
        for (const fee of inactiveFees) {
          list.append(renderFeeRow(fee, true, m));
        }
        box.append(list);
      }
      inactiveWrap.append(box);
    }
    sheet.append(inactiveWrap);
  }

  return sheet;
}

function renderAccordionCard(
  bundle: CardBundleRecord,
  effectiveDate: string,
  m: CardViewMessages,
): HTMLElement {
  const item = el("article", "tc-row tc-accordion-item");
  const expanded = state.expandedCards.has(bundle.card.id);
  const { active: activeRates } = partitionByWindow(bundle.rates, effectiveDate);
  const { active: activeFees } = partitionByWindow(bundle.fees, effectiveDate);

  const summaryBtn = el("button", "tc-accordion-trigger");
  summaryBtn.type = "button";
  summaryBtn.setAttribute("aria-expanded", String(expanded));
  summaryBtn.addEventListener("click", () =>
    toggleCardExpand(bundle.card.id, false),
  );

  const left = el("div", "tc-accordion-left");
  left.append(
    el("span", "tc-chevron", expanded ? "▾" : "▸"),
    el("span", "tc-card-name", bundle.card.name),
    el("span", "tc-card-sub", `${bundle.card.issuer} · ${bundle.card.network}`),
  );

  const right = el("div", "tc-accordion-right");
  right.append(
    renderFeeSummaryPill(activeFees, bundle.fees.length, m),
    el("span", "tc-rate-count", m.activeRateCount(activeRates.length)),
  );

  summaryBtn.append(left, right);
  item.append(summaryBtn);

  if (expanded) {
    item.append(
      renderCardSheet(bundle, effectiveDate, { showHeader: false }, m),
    );
  }
  return item;
}

function renderCandidateRow(
  candidate: CardCandidatePointer,
  effectiveDate: string,
  m: CardViewMessages,
): HTMLElement {
  const item = el("article", "tc-row tc-accordion-item");
  const expanded = state.expandedCards.has(candidate.card_id);
  const loaded = state.cardCache.get(candidate.card_id);
  const matchedIds = candidate.matched_evidence.matched_term_ids;

  const headerRow = el("div", "tc-candidate-head");

  if (state.canServerTools) {
    const toggle = el("button", "tc-accordion-trigger tc-candidate-trigger");
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.addEventListener("click", () =>
      toggleCardExpand(candidate.card_id, true),
    );
    const label =
      loaded?.status === "ready" ? loaded.bundle.card.name : candidate.card_id;
    toggle.append(
      el("span", "tc-chevron", expanded ? "▾" : "▸"),
      el("span", "tc-card-name", label),
    );
    if (loaded?.status === "ready") {
      toggle.append(
        el(
          "span",
          "tc-card-sub",
          `${loaded.bundle.card.issuer} · ${loaded.bundle.card.network}`,
        ),
      );
    }
    headerRow.append(toggle);
  } else {
    headerRow.append(el("span", "tc-card-name", candidate.card_id));
  }

  if (matchedIds.length > 0) {
    if (state.canServerTools) {
      const mOpen = state.expandedMatchedTerms.has(candidate.card_id);
      const mBtn = el(
        "button",
        `tc-pill tc-pill-neutral${mOpen ? " tc-pill-active" : ""}`,
        m.matchedTermsButton(matchedIds.length),
      );
      mBtn.type = "button";
      mBtn.setAttribute("aria-expanded", String(mOpen));
      mBtn.addEventListener("click", () =>
        toggleMatchedTerms(candidate.card_id, matchedIds),
      );
      headerRow.append(mBtn);
    } else {
      headerRow.append(
        el("span", "tc-pill tc-pill-neutral", m.matchedTermsButton(matchedIds.length)),
      );
    }
  }

  item.append(headerRow);

  if (matchedIds.length > 0 && state.expandedMatchedTerms.has(candidate.card_id)) {
    const label =
      loaded?.status === "ready" ? loaded.bundle.card.name : candidate.card_id;
    item.append(
      renderTermListDrawers(
        matchedIds,
        label,
        () => {
          state.expandedMatchedTerms.delete(candidate.card_id);
          renderAll();
        },
        m,
      ),
    );
  }

  if (expanded) {
    if (!loaded || loaded.status === "loading") {
      item.append(el("div", "tc-footer", m.candidateLoading));
    } else if (loaded.status === "error") {
      item.append(
        el(
          "div",
          "tc-feedback-err",
          `${m.candidateErrorPrefix}: ${loaded.message}`,
        ),
      );
    } else {
      item.append(
        renderCardSheet(
          loaded.bundle,
          effectiveDate,
          { showHeader: false, matchedTermIds: [] },
          m,
        ),
      );
    }
  }

  return item;
}

function renderFooter(
  options: readonly ReportOption[],
  m: CardViewMessages,
): HTMLElement {
  const bar = el("footer", "tc-footer-bar");
  bar.append(el("p", "tc-footer", m.footerNote));

  if (state.canServerTools && options.length > 0) {
    const rptBtn = el("button", "tc-link", m.reportButton);
    rptBtn.type = "button";
    rptBtn.addEventListener("click", () => toggleFooterReport(options));
    bar.append(rptBtn);
  }
  return bar;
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
        state.payload && state.payload.kind !== "error"
          ? state.payload.provenance.kind
          : undefined,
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

  if (state.payload.kind === "error") {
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

  const contextStrip = renderSearchContext(state.payload);
  if (contextStrip) root.append(contextStrip);
  for (const warn of renderWarnings(state.payload, m)) {
    root.append(warn);
  }

  const effectiveDate = effectiveDateFor(state.payload);

  if (state.payload.kind === "cards") {
    if (state.payload.cards.length === 0) {
      const empty = el("div", "tc-empty");
      empty.append(
        el("strong", undefined, m.emptyTitle),
        document.createTextNode(` · ${m.emptyBody}`),
      );
      root.append(empty);
    } else if (state.payload.cards.length === 1) {
      const wrap = el("section", "tc-single-sheet");
      wrap.append(
        renderCardSheet(
          state.payload.cards[0],
          effectiveDate,
          { showHeader: true },
          m,
        ),
      );
      root.append(wrap);
    } else {
      const list = el("div", "tc-list");
      for (const bundle of state.payload.cards) {
        list.append(renderAccordionCard(bundle, effectiveDate, m));
      }
      root.append(list);
    }
  } else {
    if (state.payload.candidates.length === 0) {
      const empty = el("div", "tc-empty");
      empty.append(
        el("strong", undefined, m.emptyTitle),
        document.createTextNode(` · ${m.emptyBody}`),
      );
      root.append(empty);
    } else {
      const list = el("div", "tc-list");
      for (const candidate of state.payload.candidates) {
        list.append(renderCandidateRow(candidate, effectiveDate, m));
      }
      root.append(list);
    }
  }

  const reportOptions = buildReportOptions(m);
  root.append(renderFooter(reportOptions, m));

  if (state.report) {
    root.append(
      renderReportPanel({
        draft: state.report,
        options: reportOptions,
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

function resetViewState(): void {
  state.expandedCards.clear();
  state.expandedRateTerms.clear();
  state.expandedMatchedTerms.clear();
  state.expandedInactive.clear();
  state.cardCache.clear();
  state.report = null;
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
  resetViewState();
  renderAll();
};

app.ontoolresult = (params) => {
  resetViewState();
  const parsed = parseCardViewPayload(params.structuredContent, params.content);
  state.payload = parsed ?? { kind: "error", error: "invalid_payload" };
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
