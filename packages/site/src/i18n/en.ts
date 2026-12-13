import type { UI } from "./zh-HK";

const prompt = `Install TapClause so you can look up Hong Kong credit-card facts.

1. Download https://tapclause.com/skill.md and save it as tapclause/SKILL.md in your skills directory.
2. Add the TapClause MCP server (streamable HTTP, no auth): https://tapclause.com/mcp
3. If you can't install skills, connect the MCP server on its own (and read skill.md once); if you can't add MCP servers, call the endpoint over plain HTTP as skill.md describes.

Once installed, silently call list_tags with limit 3 to verify the connection — don't paste the raw output. Tell me what you installed and whether it connected, then ask which cards I hold.

TapClause returns facts only. You compare the cards, and you tell me which terms you couldn't verify.`;

export const en: UI = {
  meta: {
    title: "TapClause — Know which card to tap",
    description:
      "Ask your AI assistant which Hong Kong credit card to use. With TapClause it checks the rebate rates, caps and fine print before it answers. No card numbers, no rankings.",
    imageAlt: "TapClause — Hong Kong credit-card facts MCP server and Agent Skill",
  },
  nav: {
    tagline: "Which card to tap, sorted",
    cards: "Cards",
    guides: "Guides",
    faq: "FAQ",
    primaryLabel: "Primary",
    languageLabel: "Language",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "HK Credit Card Facts MCP",
    titleLines: ["Know which card ", "to tap."],
    lede: "Ask your AI assistant which card to use for dinner, online shopping or a trip to Japan. With TapClause, it checks the rebate rates, caps and fine print on Hong Kong cards before it answers. No guessing, no copied comparison-site rankings.",
    trust: "No card numbers. TapClause never knows which cards you hold.",
  },
  prompt: {
    heading: "Set it up: paste this into your AI assistant",
    cta: "Copy setup prompt",
    manualCta: "Manual setup",
    previewToggle: "Preview the full prompt",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Select manually",
    text: prompt,
    foot: "Do it once. After that, just ask. Prefer to set it up by hand?",
    footLink: "See below.",
  },
  demo: {
    label: "Example answer",
    by: "your assistant + TapClause",
    askedLabel: "You asked",
    asked: "“Dinner at TamJai tonight, about $280. Red Card or WAKUWAKU?”",
    colCard: "Card",
    colRate: "Dining",
    colBack: "Back on $280",
    note: "Red's 8% is a designated-merchant rate — it applies because TamJai is on the list.",
    catchHeading: "Before you tap, check",
    unknowns: {
      cap_remaining: "{card} caps this rebate each month. How much have you earned so far?",
      merchant_list: "{card} only pays this rate at listed merchants. Is this one on the list?",
      octopus_topup: "{card} excludes Octopus top-ups. Not relevant to dinner.",
    },
    cardNames: { card_hsbc_red: "Red Card", card_aeon: "WAKUWAKU" },
    foot: "Figures and open checks are TapClause's real response on the cited seed (as of {date}) — verified records, each with the terms link and last-checked date. Confirm with your issuer before relying on one.",
    stamp: ["Data as of", "{date}"],
  },
  pain: {
    eyebrow: "The real catch",
    heading: "The hard part isn't the maths. It's the fine print.",
    items: [
      { q: "“Is it really 8% on dining?”", a: "The ad says 8%. The small print says listed merchants only." },
      { q: "“Have I hit this month's cap?”", a: "Past the cap, the rebate is 0%." },
      { q: "“Did this offer need registering?”", a: "Forget to register and you find out on your statement." },
    ],
  },
  how: {
    eyebrow: "How it works",
    heading: "Set up once. Then just ask.",
    steps: [
      { title: "Paste the prompt", body: "Into Claude, Cursor, or any assistant that supports skills or MCP. It installs TapClause itself." },
      { title: "Ask like you'd ask a friend", quote: "“Going to Japan next week, which card?”" },
      { title: "Get the numbers and the catch", body: "Rates, caps, registration deadlines, and anything it couldn't confirm, so your statement holds no surprises." },
    ],
  },
  compare: {
    eyebrow: "Why TapClause",
    heading: "Your AI can already answer. Why add TapClause?",
    colTopic: "",
    colPlain: "Asking an AI chatbot as-is",
    colCardex: "With TapClause",
    rows: [
      { topic: "Where numbers come from", plain: "Memory, or whatever comparison articles it finds", cardex: "Curated terms, each with a source link and a last-checked date" },
      { topic: "Fine print", plain: "Caps, registration and excluded spend often left out", cardex: "Listed one by one; anything unverified is flagged for you to check" },
      { topic: "HK card rules", plain: "Cross-border HKD fees, DCC, e-wallets, and posting-date traps are often missed", cardex: "Built-in HK card guides covering FX/CBF, e-wallets, cap windows, reward currencies, issuer quirks, and fee waivers" },
      { topic: "Rankings", plain: "Many comparison articles are affiliate content", cardex: "TapClause doesn't rank. Your assistant compares for your spend" },
      { topic: "Local names", plain: "May not know what a cha chaan teng or UnionPay is", cardex: "Cha chaan teng, HSBC, UnionPay: say it the way you normally would" },
    ],
  },
  coverage: {
    eyebrow: "Coverage",
    heading: "What does TapClause cover?",
    summary: "Covering {issuers} issuers, {cards} Hong Kong credit cards, and {tags} spend tags.",
    cta: "Browse all covered cards →",
    issuersLabel: "Issuers and cards",
    tagsLabel: "Spend tags",
  },
  cardsPage: {
    metaTitle: "Covered Hong Kong Credit Cards — TapClause",
    metaDescription:
      "Hong Kong credit-card issuers, cards, and spend tags currently covered by TapClause. Curated facts only — never rankings.",
    eyebrow: "Cards",
    heading: "Covered Hong Kong Credit Cards",
    lede: "Issuers, cards, and spend tags currently indexed in TapClause. Select any card to inspect its curated rebate rates, caps, annual fee policy, and official issuer T&C links — facts only, never rankings.",
    cardCount: "{n} cards",
    cardCountOne: "1 card",
    colCard: "Card",
    colNetwork: "Network",
    colTags: "Tagged spend",
    colFee: "Annual fee",
    colVerified: "Verified",
    generalOnly: "General spend only",
    empty: "—",
  },
  cardDetail: {
    metaTitleSuffix: "Rates & Terms — TapClause",
    metaDescription:
      "{name} ({issuer}) HK credit-card facts: rebate rates, caps, annual fee waiver, FX/CBF fees, and exclusions with official T&C sources.",
    heroNote: "Checked {date} against official {issuer} terms. Facts only — TapClause never ranks cards.",
    aliasesLabel: "Also known as: ",
    verifiedLabel: "Verified",
    ratesHeading: "What it earns",
    generalTag: "General spend",
    tagLabels: {
      dining: "Dining",
      supermarket: "Supermarket",
      online: "Online",
      overseas: "Overseas",
      general: "General spend",
      hotel: "Hotel",
      japan: "Japan spend",
      mobile_pay: "Mobile pay",
      entertainment: "Entertainment",
      travel: "Travel",
      transport: "Local transport",
    },
    seeClausesBelow: "See official T&C clauses below",
    ongoingWindow: "Ongoing",
    untilWindow: "Until {date}",
    fromWindow: "From {date}",
    windowBoth: "{from} – {to}",
    snapshotLag:
      "This page is the exported snapshot and can lag live records. For the current row, call get_card(\"{id}\").",
    noRates: "No active rates recorded in this snapshot.",
    capSummary: "Cap HK${cap} / {period}",
    capNoPeriod: "Cap HK${cap}",
    minSpendSummary: "Min spend HK${amount}",
    minSpendPeriod: "Min spend HK${amount} / {period}",
    rateUnits: {
      hkd_per_mile: "HK${value} / mile",
      points_per_hkd: "{value} pts / HK$1",
      hkd_per_point: "HK${value} / pt",
    },
    registerBySummary: "Register by {date}",
    beforeYouTapHeading: "Before you tap",
    annualFeeLabel: "Annual fee",
    feeUnknown: "Not publicly specified",
    waiverPolicies: {
      not_applicable: "Permanently waived",
      spend_threshold: "Waived with spend threshold",
      first_year: "First year waived",
      conditional: "Conditional waiver",
      none_known: "No published waiver",
      unknown: "Not publicly specified",
    },
    periods: {
      calendar_month: "calendar month",
      statement_month: "statement month",
      statement_cycle: "statement cycle",
      calendar_year: "year",
      per_transaction: "transaction",
    },
    ccyScopes: {
      non_hkd: "Foreign-currency fee",
      hkd_outside_hk: "Overseas HKD fee (CBF)",
      local_hkd: "Local HKD spend",
    },
    termKinds: {
      cap: "Cap",
      min_spend: "Minimum spend",
      fx_fee: "FX / CBF fee",
      settlement: "Settlement currency",
      registration_required: "Registration required",
      merchant_list: "Designated merchants only",
      channel: "Channel restriction",
      geo: "Geographic restriction",
      eligibility: "Eligibility",
      exclusion: "Exclusions",
    },
    compareHeading: "Compare this card against the rest of your wallet",
    compareBody:
      "TapClause never names a best card. Connect TapClause to your AI assistant once — next time you're about to pay, ask it to compare {name} with the other cards you hold, caps and FX fees included.",
    compareExampleLabel: "Try asking your AI",
    compareExample: "“Spending $500 here — should I tap {name} or another card in my wallet?”",
    compareCta: "Set up in your AI assistant (1 min) →",
    agentNote: "For AI agents & developers:",
    agentMcpLabel: "Remote MCP",
    agentMdLabel: "Markdown fact sheet",
    sourcesHeading: "Official sources & full T&C notes",
    sourcesNote: "Figures are curated from official issuer pages and T&C documents. Card terms change often — confirm with your issuer before a large spend.",
    fullClausesToggle: "Read all {n} recorded T&C clauses",
    sourceLink: "Official T&C",
    moreFromIssuer: "More {issuer} cards",
    allCardsLink: "Browse all covered cards →",
    searchPlaceholder: "Search cards or issuers…",
    allTagsLabel: "All",
    noMatch: "No matching cards found. Try another keyword or category.",
    matchCount: "Showing {n} cards",
  },
  cardsFacet: {
    tagMetaTitle: "{tag} Hong Kong Credit Cards: Rates & Terms — TapClause",
    tagMetaDescription:
      "Hong Kong credit cards earning {tag} rewards: rebate rates, caps, minimum spend, and official T&C sources. Facts only — never rankings.",
    tagHeading: "{tag} Credit Cards",
    tagLede:
      "Hong Kong credit cards in TapClause with active rates tagged {tag}, listed alphabetically by issuer and card name. Facts only — never rankings.",
    issuerMetaTitle: "{issuer} Hong Kong Credit Cards: Rates & Terms — TapClause",
    issuerMetaDescription:
      "Hong Kong credit cards issued by {issuer}: rebate rates, spend categories, annual fee waivers, and official T&C sources. Facts only — never rankings.",
    issuerHeading: "{issuer} Credit Cards",
    issuerLede:
      "Hong Kong credit cards issued by {issuer} currently indexed in TapClause. Facts only — never rankings.",
    colTagRate: "Rate",
    colCatch: "Key terms",
    otherTagsHeading: "Other spend categories",
    otherIssuersHeading: "Other issuers",
    noCards: "No cards indexed for this category in the current snapshot.",
  },
  faq: {
    metaTitle: "FAQ — TapClause",
    metaDescription:
      "Frequently asked questions about TapClause: whether it ranks cards, privacy and card numbers, accuracy, supported AI assistants, and how terms are updated.",
    eyebrow: "FAQ",
    heading: "FAQ",
    lede: "Answers on how TapClause works, where card facts come from, privacy boundaries, and which AI assistants work with it.",
    items: [
      {
        q: "Will TapClause tell me which card is best?",
        a: "No. TapClause provides facts like rebate rates, caps and terms. Your AI assistant compares them for your spend and the cards you hold, and tells you which conditions it couldn't verify.",
      },
      {
        q: "Do I need to give a card number or log in?",
        a: "No. TapClause takes no card numbers, stores no list of your cards, and sees no transactions. Which cards you hold stays between you and your assistant.",
      },
      {
        q: "Are the numbers accurate?",
        a: "Most figures are cited — each verified record links to the issuer's terms with a last-checked date, and anything still unverified is flagged illustrative. Card terms change often, so confirm with your issuer before a large spend.",
      },
      {
        q: "Which AI assistants work with it?",
        a: "Works with Claude, ChatGPT, Cursor, and other AI assistants that support MCP or reading a URL. The easiest way is copying the setup prompt on the home page, or adding the connection URL in your assistant's settings.",
      },
      {
        q: "How is the data updated?",
        a: "Data is curated ahead of time; nothing is scraped from bank sites on request. Every change is checked against the issuer's page and approved by a person before it goes live.",
      },
      {
        q: "Do I need to sign up or get an API key?",
        a: "No. The data connection is public, with no sign-up and no key. The source code is on GitHub under the MIT licence.",
      },
      {
        q: "Is TapClause affiliated with any card issuer?",
        a: "No. TapClause is an open-source project with no affiliation, partnership, or endorsement from any issuer. Card and issuer names are used only to describe facts; the issuer's own terms are final.",
      },
      {
        q: "Does TapClause offer a public Hong Kong credit card API or dataset?",
        a: "Yes. POST https://tapclause.com/mcp is a public, no-auth, stateless Streamable HTTP MCP endpoint that you can also call as a plain JSON-RPC HTTP API. If you want a local SQL snapshot for development, seed/seed.sql is available on GitHub under MIT (dev snapshot only — not the live source of truth).",
      },
      {
        q: "Can I call TapClause from curl, Python, or a custom agent without an MCP client?",
        a: "Yes. The /mcp endpoint is stateless HTTP and needs no initialize handshake. Send a JSON-RPC POST with curl, Python, or a Node/edge runtime to get structured facts; requests from a browser page are rejected unless the origin is loopback (local development). See /en/developers for copy-paste examples.",
      },
    ],
  },
  manual: {
    eyebrow: "Get started",
    heading: "Set it up by hand",
    sub: "The easiest way is copying the setup prompt above into your AI assistant. To connect manually in your assistant's settings, paste the connection URL below.",
    skillTitle: "Option 1: Share the setup link",
    skillBody: "For AI assistants that can read URLs (like ChatGPT or Claude), you can point them to this link to look up cards.",
    mcpTitle: "Option 2: Connection URL (MCP)",
    mcpBody: "Public, no key needed. Paste this URL into any MCP-compatible assistant.",
    jsonToggle: "Advanced / CLI config (JSON)",
  },
  footer: {
    note: "Card terms change often. Confirm with your issuer before a big spend. TapClause is not affiliated with any issuer; card names describe facts only.",
    cards: "Cards",
    guides: "HK Card Guides",
    faq: "FAQ",
    developers: "Developers / MCP API",
  },
  developers: {
    metaTitle: "Hong Kong Credit Card MCP Server & Stateless HTTP API — TapClause",
    metaDescription:
      "Public, no-auth, stateless Streamable HTTP MCP server and JSON-RPC API for Hong Kong credit-card facts. Works with Claude Desktop, Cursor, VS Code, curl, and server-side runtimes. Facts only — never rankings.",
    eyebrow: "Developers / MCP API",
    heading: "Hong Kong Credit Card MCP Server & HTTP API",
    lede: "POST https://tapclause.com/mcp is a public, no-auth, stateless Streamable HTTP MCP endpoint. Connect any MCP client or call it over plain HTTP (curl / server-side fetch) to retrieve curated Hong Kong credit-card rates, caps, annual fees, and exclusions.",
    connectHeading: "Quick connect (no API key)",
    mcpClientTitle: "MCP client config (Claude Desktop / Cursor / VS Code / Windsurf)",
    mcpClientNote: "Paste into any Streamable HTTP MCP client config. No sign-up, no token, no auth headers required.",
    rawHttpTitle: "Raw HTTP with curl (no MCP client required)",
    rawHttpNote: "The endpoint is stateless — no initialize handshake needed. Send both application/json and text/event-stream in Accept; parse the SSE data: line and read result.structuredContent. Requests from a browser page are rejected unless the origin is loopback (local development), so call it from curl or a server-side runtime.",
    fetchTitle: "JavaScript / TypeScript (fetch)",
    toolsHeading: "MCP tool reference",
    toolsNote: "Generated from skills/tapclause/SKILL.md (single source of truth). List tools return compact pages with limit; follow up with get_card / get_term by id — TapClause never dumps the whole catalog.",
    colTool: "Tool",
    colWhen: "Call it when",
    colArgs: "Key args",
    discoveryHeading: "Machine discovery & data snapshot",
    discoveryNote: "Live facts live in Cloudflare D1 and update through human-approved proposals. Use these endpoints for agent discovery, or inspect the MIT dev snapshot on GitHub.",
    seedNote: "seed/seed.sql on GitHub is an exported development snapshot (not the live source of truth). Call /mcp for current production records.",
    boundariesHeading: "Boundaries & fair use",
    boundariesItems: [
      "Facts only, never rankings: tools return structured records and rebate math under explicit assumptions. Ranking stays with the caller.",
      "No personal data: stateless and anonymous. Never pass card numbers, held-card lists, or transaction records.",
      "Fair use, no SLA: public free endpoint with best-effort per-IP rate limiting and no commercial SLA. Cache responses or self-host from the MIT repo for heavy workloads.",
    ],
    linkMcp: "Remote MCP / HTTP endpoint",
    linkServerCard: "MCP Server Card (JSON)",
    linkSkill: "Agent Skill (SKILL.md)",
    linkLlms: "llms.txt (compact index)",
    linkLlmsFull: "llms-full.txt (full context)",
    linkContract: "Full API contract & error codes (contract.md)",
    linkServerJson: "MCP Registry manifest (server.json)",
    linkSeedSql: "Dev snapshot (seed/seed.sql — MIT)",
  },
  guides: {
    metaTitle: "Hong Kong Credit-Card Guides — TapClause",
    metaDescription:
      "Curated, zero-affiliate reference guides to Hong Kong credit-card mechanics: CBF & DCC settlement scopes, e-wallets & MCC, reward currencies, issuer conventions, cap windows, and annual fee waivers.",
    eyebrow: "Guides",
    heading: "Hong Kong Credit-Card Mechanics",
    lede: "Curated, zero-affiliate reference guides covering the cross-issuer rules that trip up Hong Kong credit-card rebate calculations.",
    reviewedLabel: "Reviewed",
    faqHeading: "Common Hong Kong questions",
    referenceHeading: "Full mechanics reference",
    referenceNote: "Complete structured reference covering the underlying issuer rules.",
    referenceToggle: "Read full mechanics reference",
    moreHeading: "More Hong Kong credit-card guides",
    mcpCallout: {
      heading: "Need live per-card terms and rebate maths for your wallet?",
      body: "This guide explains Hong Kong market mechanics, not live per-card figures (data as of {date}). Connect your AI assistant to TapClause for free to filter by the cards you hold, check caps and exclusions, and compare scenarios live.",
      endpointLabel: "Connection URL",
      toolsLabel: "Live tools",
      skillLabel: "Skill",
      serverCardLabel: "MCP Server Card",
      llmsLabel: "llms.txt",
      setupCta: "Set up in your AI assistant (1 min) →",
    },
    items: {
      "settlement-and-fx": {
        title: "Settlement Scopes, CBF & DCC",
        summary:
          "How Hong Kong issuers classify local HKD, overseas HKD (CBF), and non-HKD spends — why App Store, Netflix, Agoda, and Taobao HKD bills can trigger cross-border fees, and how to avoid DCC.",
        faqs: [
          {
            q: "Why do HKD charges on App Store, Netflix, Agoda, or Taobao incur a Cross-Border Fee (CBF)?",
            a: "When a merchant is registered or acquired outside Hong Kong but bills in HKD (hkd_outside_hk), Visa and Mastercard commonly assess a Cross-Border Fee (CBF). These transactions also typically fail foreign-currency (non_hkd) bonus rates.",
          },
          {
            q: "Should you pay in HKD (DCC) or local currency when spending overseas?",
            a: "Local currency is generally safer. Choosing HKD triggers Dynamic Currency Conversion (DCC), where the merchant's acquirer applies an unfavourable exchange markup while the charge can still settle as overseas HKD (hkd_outside_hk) and lose foreign-currency bonus rates.",
          },
          {
            q: "How should you calculate net rebate on foreign-currency spend?",
            a: "Subtract the card's foreign-currency transaction fee from the gross rebate rate, and check any minimum spend or cap. TapClause's score_candidates and get_term surface fx_fee and settlement terms so your assistant can net them accurately.",
          },
        ],
      },
      "wallets-and-mcc": {
        title: "Digital Wallets, MCC & Payment Rails",
        summary:
          "How Hong Kong issuers classify Apple Pay, Google Pay, AlipayHK, WeChat Pay HK, PayMe, Octopus AAVS, and e-banking bill payments — and why MCC and exclusions affect eligibility.",
        faqs: [
          {
            q: "Does tapping Apple Pay or Google Pay count as online spend or physical spend?",
            a: "It depends on the channel and issuer rules: in-store NFC taps are typically treated as contactless/mobile-wallet retail spend rather than online spend, whereas in-app or web Apple Pay checkouts are more often classified as online. Always check the card's channel and exclusion terms.",
          },
          {
            q: "Do AlipayHK, WeChat Pay HK, PayMe transfers, or Octopus AAVS earn card rebates?",
            a: "Many Hong Kong issuers exclude e-wallet top-ups, P2P transfers, and Octopus AAVS from bonus rates, or cap them separately. Retail merchant payments via a wallet can also be treated differently from transfers or reloads.",
          },
          {
            q: "Why do tax, insurance, and utility bill payments often earn 0% rebate?",
            a: "Issuers filter transactions by Merchant Category Code (MCC) and payment rail. E-banking bill payments, IRD tax, insurance, government services, and utilities frequently fall under standard exclusion clauses — check mcc and exclusion terms before assuming a rate applies.",
          },
        ],
      },
      "posting-caps-windows": {
        title: "Posting Dates, Caps, Quotas & Stacking",
        summary:
          "How Hong Kong issuers apply transaction vs posting dates, calendar-month vs statement-cycle cap windows, registration gates, FCFS quotas, clawbacks, and exclusive_group stacking.",
        faqs: [
          {
            q: "For month-end purchases, do rebate caps follow the transaction date or posting date?",
            a: "It varies by issuer and promotion. Many offers require spending within the promo period and posting by a cut-off date; purchases in the last 2–3 days of a month often post in the next period and count against the next cap window.",
          },
          {
            q: "Do monthly rebate caps reset by calendar month or statement cycle?",
            a: "Both are common in Hong Kong: calendar-month caps reset on the 1st of each month, while statement-cycle caps reset on your card's billing date. Confirm your remaining cap before relying on a capped bonus rate.",
          },
          {
            q: "Can two bonus offers on the same card stack on one transaction?",
            a: "Not always. Some promotions sit in an exclusive_group where only one rate applies by priority, and others require prior registration or fall under first-come-first-served quotas.",
          },
        ],
      },
      "reward-currencies": {
        title: "HK Reward Currencies, Miles & Point Valuation",
        summary:
          "How Hong Kong issuers structure RewardCash, DBS$, +FUN Dollars, yuu points, and airline miles (Asia Miles, Avios, KrisFlyer) — and how to compare them with assumptions.hkd_per_point.",
        faqs: [
          {
            q: "How do RewardCash, DBS$, and +FUN Dollars differ from plain cashback?",
            a: "They typically carry a fixed statement-credit face value, but can also be converted into airline miles or other rewards whose value depends on how you redeem — and conversions may carry fees or minimum thresholds.",
          },
          {
            q: "How do you compare a miles card (Asia Miles / Avios) against a cashback card?",
            a: "Set your own HKD valuation per mile (for example via assumptions.hkd_per_point in score_candidates). TapClause does not impose a universal mile value; it calculates under your stated assumption so your assistant can compare apples to apples.",
          },
          {
            q: "Does 'X times yuu points' equal X% cashback?",
            a: "No. yuu points use their own earning ratio and redemption thresholds, so convert the point earn into effective HKD value and check designated-merchant or minimum-spend rules before comparing.",
          },
        ],
      },
      "issuer-conventions": {
        title: "Hong Kong Issuer & Network Conventions",
        summary:
          "Cross-card issuer mechanics in Hong Kong: HSBC Red Hot Rewards allocation, DBS Card+ InstaRedeem, Hang Seng +FUN Dollars, UnionPay Dual Currency accounts, and supplementary card rules.",
        faqs: [
          {
            q: "How does HSBC Red Hot Rewards of Your Choice work across categories?",
            a: "Cardholders allocate extra RewardCash multipliers across chosen spending categories (such as Dining, Home, Lifestyle, Shopping, and Overseas) subject to annual allocation windows. An assistant should confirm your allocation rather than assuming the maximum multiplier.",
          },
          {
            q: "How does a UnionPay Dual Currency card differ from Visa or Mastercard?",
            a: "UnionPay Dual Currency cards pair an HKD account with an RMB account so Mainland RMB spends post directly in RMB without foreign-currency conversion fees; non-RMB overseas fees and merchant acceptance also differ from Visa and Mastercard.",
          },
          {
            q: "Do supplementary cards have separate rebate caps from the principal card?",
            a: "Most Hong Kong issuers combine principal and supplementary card spend under one shared cap, while some welcome offers or promos exclude supplementary cards — verify eligibility terms per offer.",
          },
        ],
      },
      "annual-fees-waivers": {
        title: "Annual Fees & Waiver Practices in Hong Kong",
        summary:
          "How Hong Kong credit-card annual fee waivers work in practice — first-year waivers, automated hotlines, CS requests, banking-tier waivers, clawback risks, and card_fees.waiver_policy.",
        faqs: [
          {
            q: "Can you always waive a Hong Kong credit card's annual fee by calling the bank?",
            a: "Many mass-market cards offer automated hotline or CS fee waivers, but waivers are never guaranteed on every card. Premium or miles cards may decline waivers or require a retention spend target.",
          },
          {
            q: "What does card_fees.waiver_policy mean in TapClause?",
            a: "TapClause records only the issuer's stated fee policy (such as first-year waiver, spend threshold, banking-tier conditional, or on-request/none known) without treating anecdotal forum reports as guaranteed terms.",
          },
          {
            q: "What should you check before cancelling a card to avoid an annual fee?",
            a: "Check for unredeemed points or rebates, active instalment plans, autopay mandates, and welcome-offer clawback holding periods before closing the account.",
          },
        ],
      },
      "welcome-offers-cooling-off": {
        title: "Welcome Offers, Cooling-Off Periods & Eligible Spend in Hong Kong",
        summary:
          "Structural rules behind Hong Kong credit-card welcome offers: new-to-bank vs new-to-card cooling-off clocks, common spend exclusions (e-wallets, Octopus, tax, insurance), approval-date windows, and early-cancellation clawbacks.",
        faqs: [
          {
            q: "How is a Hong Kong credit-card cooling-off period counted?",
            a: "Definitions vary by issuer and promo. Look-back windows are typically measured backward from the new application or approval date against the issuer's formal account-closure confirmation date — not the day you called to cancel. Always check the current welcome T&C.",
          },
          {
            q: "Which transactions are commonly excluded from eligible welcome spend?",
            a: "Most Hong Kong welcome-offer T&Cs exclude e-wallet top-ups and P2P transfers (PayMe, AlipayHK, WeChat Pay HK), Octopus AAVS and manual top-ups, online bill payments, tax, insurance premiums, cash advances, and refunded or unposted charges.",
          },
          {
            q: "Does TapClause track live welcome-offer bonuses or issuer cooling-off durations?",
            a: "No. TapClause's D1 database curates ongoing earn rates, caps, exclusions, and annual fees — not volatile welcome-offer tables. Use this guide as a structural checklist and verify exact durations and spend targets against the issuer's latest T&C.",
          },
        ],
      },
      "northbound-mainland-spend": {
        title: "Mainland China & Northbound Spending Rails for HK Cards",
        summary:
          "How Hong Kong credit cards settle in Mainland China: AlipayHK / WeChat Pay HK cross-border HKD billing, Mainland Alipay / WeChat Pay foreign-card surcharges, and UnionPay Dual Currency RMB settlement.",
        faqs: [
          {
            q: "Does paying in Mainland China via AlipayHK or WeChat Pay HK count as overseas foreign-currency spend?",
            a: "Usually no. HK wallets convert RMB to HKD inside the wallet and bill your Hong Kong card as a local HKD e-wallet charge (local_hkd), which fails non_hkd overseas rates and may hit e-wallet exclusions.",
          },
          {
            q: "What fee traps apply when binding an HK Visa or Mastercard to Mainland Alipay or WeChat Pay?",
            a: "Single transactions above the Mainland platform's fee-free threshold can incur a platform foreign-card surcharge (commonly ~3%; verify in-app) on top of your HK issuer's non_hkd FX fee, often outweighing the card rebate.",
          },
          {
            q: "How does a UnionPay Dual Currency card differ for Mainland spending?",
            a: "CNY transactions post directly to the card's RMB sub-account, generally avoiding FX conversion fees and Visa/Mastercard HKD cross-border fees — though you must repay the RMB sub-account in RMB or via the issuer's conversion channel.",
          },
        ],
      },
      "japan-and-ota-booking": {
        title: "Japan Travel, Transit IC Top-Ups & OTA Booking Traps",
        summary:
          "Structural rules for Japan travel and overseas OTAs (Agoda, Booking.com, Trip.com, Klook): Apple Pay Suica/PASMO/ICOCA classification, PayPay QR via AlipayHK or Octopus App, tax-free refunds, and OTA HKD CBF traps.",
        faqs: [
          {
            q: "How do Hong Kong issuers classify Apple Pay Suica, PASMO, or ICOCA top-ups?",
            a: "Mobile IC top-ups settle in JPY as in-app transit reloads, not physical overseas POS spend. Some issuers count them as online or foreign-currency spend while others exclude transit or wallet reloads — always check channel and exclusion terms.",
          },
          {
            q: "Why does paying in HKD on Agoda, Booking.com, Trip.com, or Klook trigger a fee?",
            a: "Many overseas OTAs acquire outside Hong Kong. Billing in HKD classifies the charge as hkd_outside_hk — risking a Visa/Mastercard Cross-Border Fee (CBF, commonly ~1%) while disqualifying non_hkd overseas bonus rates.",
          },
          {
            q: "Does paying PayPay QR in Japan via AlipayHK or Octopus App earn Japan foreign-currency card rebates?",
            a: "No. AlipayHK converts JPY to HKD and bills your card as a local HKD e-wallet charge, while Octopus App draws from HKD Octopus balance (so any card rebate depends only on upstream AAVS or Octopus top-up terms) — neither counts as JPY (non_hkd) overseas spend.",
          },
        ],
      },
      "bills-tax-insurance": {
        title: "Bills, Tax, Insurance, Tuition & Rent Payment Mechanics in Hong Kong",
        summary:
          "How the same Hong Kong bill is classified across four payment channels (e-banking bill pay, direct merchant portal, card Autopay, and third-party rent/bill platforms), plus traps on IRD tax, insurance, medical bills, and merchant instalments.",
        faqs: [
          {
            q: "Why do e-banking bill payments for tax, insurance, or utilities usually earn no rebate?",
            a: "E-banking bill payments route through the bank's internal bill-pay rail rather than card-network retail, so most cards exclude them from base rebates and welcome spend unless a dedicated bill-pay rate or registered seasonal tax promo applies.",
          },
          {
            q: "Is paying insurance directly on an insurer's website different from e-banking bill pay?",
            a: "Yes — direct online payment passes the insurer's MCC whereas e-banking uses the bank's bill-pay rail. However, many issuers still exclude insurance MCCs or cap them separately, and treatment can differ across first-year, renewal, and savings policies.",
          },
          {
            q: "How should you evaluate paying Hong Kong rent via third-party platforms like KeyChain Pay or RentSmart?",
            a: "Third-party rent platforms charge a percentage service fee and post under a platform or property-management MCC. Always net the live platform fee against the card's verified rebate and check whether the issuer excludes that MCC.",
          },
        ],
      },
      "hk-everyday-mcc-traps": {
        title: "Hong Kong Everyday MCC Grey Areas: Food Delivery, Hotel Dining & Supermarkets",
        summary:
          "Common Hong Kong MCC traps across KeeTa and Foodpanda food delivery, hotel restaurants, bakeries and fast food, department-store supermarkets (SOGO, YATA, AEON), online grocers (HKTVmall, PNS), and Apple Store pre-authorisations.",
        faqs: [
          {
            q: "Do KeeTa or Foodpanda orders count as online spend or dining spend?",
            a: "Issuers split on food delivery apps: some classify them as online spend, some as dining, and some exclude specific platforms or e-wallet checkouts (such as AlipayHK). Also check whether the platform settles locally or triggers hkd_outside_hk fees.",
          },
          {
            q: "Why do hotel restaurants, bakeries, or fast-food outlets sometimes miss dining bonus rates?",
            a: "Restaurants inside hotels frequently settle under a hotel/lodging MCC rather than a standalone restaurant MCC, and many Hong Kong dining rates explicitly exclude hotel dining, banquets, bakeries, fast food, and private clubs.",
          },
          {
            q: "Do supermarkets inside SOGO, YATA, or AEON — or online grocers like HKTVmall and PNS — earn supermarket rates?",
            a: "Supermarkets inside department stores often settle under the parent department-store MCC, while online grocers vary between online, supermarket, and named merchant_list whitelists. Pass the merchant name to TapClause and inspect mcc and merchant_list terms.",
          },
        ],
      },
    },
  },
  notFound: {
    title: "Page not found",
    body: "The link may be mistyped, or the page has moved.",
    home: "Back home",
  },
};
