const prompt = `幫我安裝 TapClause，等你查到香港信用卡嘅資料。

1. 下載 https://tapclause.com/skill.md，存做你 skills 目錄入面嘅 tapclause/SKILL.md。
2. 加 TapClause MCP server（streamable HTTP，唔使 auth）：https://tapclause.com/mcp
3. 裝唔到 skill 就淨接 MCP（順手讀一次 skill.md）；接唔到 MCP 就照 skill.md 用普通 HTTP call 個 endpoint。

裝完自己 call 一次 list_tags（limit 3）確認連到線，唔使貼原始結果——話我知裝咗邊樣、連唔連到，然後問我手上有邊幾張卡。

TapClause 只係俾事實。比較邊張卡由你做，邊啲條款你核實唔到，要話俾我知。`;

export const zhHK = {
  meta: {
    title: "TapClause — 碌邊張卡，問一句就知",
    description:
      "問你嘅 AI 助手碌邊張香港信用卡。裝咗 TapClause，佢會先查清楚回贈、上限同細則先答你。唔使卡號，唔排名。",
    imageAlt: "TapClause — 香港信用卡事實嘅 MCP server 同 AI 助手 skill",
  },
  nav: {
    tagline: "碌邊張卡，問一句就知",
    cards: "覆蓋卡表",
    guides: "指南",
    faq: "常見問題",
    primaryLabel: "主導覽",
    languageLabel: "語言",
    skip: "跳到主要內容",
  },
  hero: {
    eyebrow: "香港信用卡條款 MCP",
    titleLines: ["碌邊張卡，", "問一句", "就知。"],
    lede: "食飯、online shopping、去日本，問你嘅 AI 助手碌邊張卡。裝咗 TapClause，佢會先查清楚香港信用卡嘅回贈、上限同細則先答你。唔靠估，亦唔係照抄比較網站嘅排名。",
    trust: "唔使卡號。TapClause 唔知你有咩卡。",
  },
  prompt: {
    heading: "設定：將呢段貼落你嘅 AI 助手",
    cta: "複製設定 prompt",
    manualCta: "手動設定",
    previewToggle: "展開睇完整 prompt",
    copy: "複製",
    copied: "已複製",
    copyFailed: "請手動選取",
    text: prompt,
    foot: "設定一次就得，之後直接問。想自己手動設定？",
    footLink: "睇下面。",
  },
  demo: {
    label: "示範答案",
    by: "你嘅 AI 助手 + TapClause",
    askedLabel: "你問",
    asked: "「今晚譚仔食 $280，碌 Red Card 定 WAKUWAKU？」",
    colCard: "卡",
    colRate: "食肆",
    colBack: "$280 回贈",
    note: "Red 嘅 8% 只限指定商戶——譚仔喺名單上面，先計到呢個率。",
    catchHeading: "碌之前確認吓",
    unknowns: {
      cap_remaining: "{card} 回贈每月有上限，你今個月賺咗幾多？",
      merchant_list: "{card} 呢個回贈只限指定商戶，呢間喺唔喺名單？",
      octopus_topup: "{card} 唔計八達通增值，食飯唔關事。",
    },
    cardNames: { card_hsbc_red: "Red Card", card_aeon: "WAKUWAKU" },
    foot: "數字同待確認項目係 TapClause 對已核實數據（{date}）嘅真實回應——每條都附發卡行條款連結同最後核實日期。簽大額前，都係同發卡行確認穩陣。",
    stamp: ["數據截至", "{date}"],
  },
  pain: {
    eyebrow: "最易中伏嘅地方",
    heading: "碌卡前最煩唔係計數，係唔知啲細則。",
    items: [
      { q: "「呢張卡食飯係咪真係 8%？」", a: "廣告寫 8%，細字話只限指定商戶。" },
      { q: "「今個月爆咗 cap 未？」", a: "回贈有上限，過咗就係 0%。" },
      { q: "「呢個優惠使唔使登記？」", a: "唔記得登記，等月結單出咗先知白碌。" },
    ],
  },
  how: {
    eyebrow: "點運作",
    heading: "設定一次，之後照問。",
    steps: [
      { title: "貼段 prompt", body: "貼落 Claude、Cursor，或者其他支援 skill 或 MCP 嘅 AI 助手，佢會自己裝好 TapClause。" },
      { title: "好似問朋友咁問", quote: "「下個禮拜去日本，碌邊張好？」" },
      { title: "數同細則一次過講", body: "回贈、上限、登記限期，連佢查唔到嘅都話埋你知，唔使等月結單先發現中伏。" },
    ],
  },
  compare: {
    eyebrow: "點解要裝",
    heading: "直接問 AI 都得，點解要 TapClause？",
    colTopic: "",
    colPlain: "直接問 AI 聊天工具",
    colCardex: "裝咗 TapClause",
    rows: [
      { topic: "數字從邊度嚟", plain: "靠記憶估，或者讀網上比較文", cardex: "查整理好嘅條款，每個數都有來源連結同核實日期" },
      { topic: "細則", plain: "上限、登記、唔計嘅簽賬好多時冇講", cardex: "逐條列出；查唔到嘅，講明要你確認" },
      { topic: "香港玩法", plain: "海外港幣手續費、DCC、電子錢包計唔計、入賬日成日漏講", cardex: "內置香港信用卡指南——外幣費、電子錢包、入賬同上限、積分、銀行慣例、年費豁免都查到" },
      { topic: "排名", plain: "網上比較文好多係聯盟推廣，排名未必中立", cardex: "TapClause 唔排名，由你嘅 AI 助手按你嘅消費比較" },
      { topic: "廣東話", plain: "「茶餐廳」「銀聯」未必知你講咩", cardex: "茶餐廳、匯豐、銀聯，你平時點講就點講" },
    ],
  },
  coverage: {
    eyebrow: "覆蓋範圍",
    heading: "而家覆蓋邊啲卡？",
    summary: "覆蓋 {issuers} 間發卡行、{cards} 張香港信用卡、{tags} 個簽賬分類。",
    cta: "睇晒全部覆蓋嘅卡 →",
    issuersLabel: "發卡行同卡",
    tagsLabel: "簽賬分類",
  },
  cardsPage: {
    metaTitle: "覆蓋嘅香港信用卡 — TapClause",
    metaDescription:
      "TapClause 目前覆蓋嘅香港發卡行、信用卡同簽賬分類一覽。只提供條款事實，唔做排名。",
    eyebrow: "覆蓋卡表",
    heading: "覆蓋嘅香港信用卡",
    lede: "以下係 TapClause 目前收錄嘅香港發卡行、信用卡同簽賬分類。撳任何一張卡可以睇回贈比率、上限、年費同官方條款來源；資料只列事實，唔代表推薦或排名。",
    cardCount: "{n} 張卡",
    cardCountOne: "1 張卡",
    colCard: "信用卡",
    colNetwork: "結算網絡",
    colTags: "指定簽賬分類",
    colFee: "年費",
    colVerified: "核實日期",
    generalOnly: "只有一般簽賬",
    empty: "—",
  },
  cardDetail: {
    metaTitleSuffix: "回贈、上限、年費同條款 — TapClause",
    metaDescription:
      "{name}（{issuer}）嘅香港信用卡事實表：回贈比率、簽賬上限、年費豁免、外幣手續費同唔計嘅簽賬，連官方來源，冇聯盟推廣。",
    heroNote: "對到 {date}，跟 {issuer} 官方條款核過。TapClause 只提供事實，唔做排名。",
    aliasesLabel: "常見稱呼：",
    verifiedLabel: "核實日期",
    ratesHeading: "呢張卡點賺回贈",
    generalTag: "一般簽賬",
    tagLabels: {
      dining: "食肆",
      supermarket: "超市",
      online: "網購",
      overseas: "海外簽賬",
      general: "一般簽賬",
      hotel: "酒店",
      japan: "日本簽賬",
      mobile_pay: "流動支付",
      entertainment: "娛樂",
      travel: "旅遊",
      transport: "本地交通",
    },
    seeClausesBelow: "睇下面嘅官方條款原文",
    ongoingWindow: "冇完結日期",
    untilWindow: "到 {date}",
    fromWindow: "由 {date} 開始",
    windowBoth: "{from} 到 {to}",
    snapshotLag: "呢頁係匯出嘅 snapshot，未必係最新紀錄。要最新就 call get_card(\"{id}\")。",
    noRates: "暫時冇收錄到而家嘅回贈比率。",
    capSummary: "上限 HK${cap}／{period}",
    capNoPeriod: "上限 HK${cap}",
    minSpendSummary: "最低簽賬 HK${amount}",
    minSpendPeriod: "最低簽賬 HK${amount}／{period}",
    rateUnits: {
      hkd_per_mile: "HK${value}／里",
      points_per_hkd: "{value} 分／HK$1",
      hkd_per_point: "HK${value}／分",
    },
    registerBySummary: "要喺 {date} 前登記",
    beforeYouTapHeading: "碌之前要留意",
    annualFeeLabel: "年費",
    feeUnknown: "冇公開寫明",
    waiverPolicies: {
      not_applicable: "永久免年費",
      spend_threshold: "簽滿指定金額就豁免",
      first_year: "首年免年費",
      conditional: "睇發卡行條件先豁免",
      none_known: "未見公開豁免",
      unknown: "冇公開寫明",
    },
    periods: {
      calendar_month: "曆月",
      statement_month: "結單月",
      statement_cycle: "月結單週期",
      calendar_year: "年",
      per_transaction: "筆",
    },
    ccyScopes: {
      non_hkd: "外幣簽賬手續費",
      hkd_outside_hk: "海外商戶港幣交易費（CBF）",
      local_hkd: "本地港幣交易",
    },
    termKinds: {
      cap: "回贈上限",
      min_spend: "最低簽賬要求",
      fx_fee: "外幣 / CBF 手續費",
      settlement: "結算貨幣要求",
      registration_required: "需要預先登記",
      merchant_list: "只限指定商戶",
      channel: "付款渠道限制",
      geo: "地區限制",
      eligibility: "資格條件",
      exclusion: "不合資格簽賬",
    },
    compareHeading: "想知呢張卡定你銀包其他卡抵啲？",
    compareBody:
      "TapClause 唔會幫你排名。喺你嘅 AI 助手裝一次 TapClause，之後每次買嘢直接問佢，佢會按你銀包入面嘅卡幫你計埋上限、外幣費同排除條款。",
    compareExampleLabel: "裝好之後可以咁問",
    compareExample: "「今次消費 $500，碌 {name} 定我銀包其他卡好？」",
    compareCta: "1 分鐘設定你嘅 AI 助手 →",
    agentNote: "AI 助手／開發者：",
    agentMcpLabel: "Remote MCP",
    agentMdLabel: "Markdown 事實表",
    sourcesHeading: "官方條款來源同細則原文",
    sourcesNote: "所有數字都係根據發卡行公開頁面同條款文件整理。信用卡條款隨時更新，簽大額前記得同發卡行確認。",
    fullClausesToggle: "展開全部 {n} 條條款原文（英文）",
    sourceLink: "官方條款",
    moreFromIssuer: "{issuer} 其他卡",
    allCardsLink: "睇晒全部覆蓋嘅卡 →",
    searchPlaceholder: "搜尋卡名或銀行…",
    allTagsLabel: "全部",
    noMatch: "搵唔到符合條件嘅信用卡，試下轉其他關鍵字或分類。",
    matchCount: "顯示 {n} 張卡",
  },
  cardsFacet: {
    tagMetaTitle: "{tag}信用卡回贈與條款事實 — TapClause",
    tagMetaDescription:
      "香港{tag}信用卡嘅回贈比率、上限、最低簽賬同官方條款來源一覽。只列事實，唔做排名。",
    tagHeading: "{tag}信用卡",
    tagLede:
      "以下係 TapClause 目前收錄有 {tag} 類別回贈嘅香港信用卡，按發卡行同卡名排列。只列公開條款事實，唔代表推薦或排名。",
    issuerMetaTitle: "{issuer} 信用卡回贈、上限與年費條款 — TapClause",
    issuerMetaDescription:
      "{issuer} 香港信用卡事實一覽：回贈比率、簽賬分類、年費豁免政策同官方條款來源。只列事實，唔做排名。",
    issuerHeading: "{issuer} 信用卡",
    issuerLede:
      "以下係 TapClause 目前收錄由 {issuer} 發行嘅香港信用卡，只列公開條款事實，唔代表推薦或排名。",
    colTagRate: "回贈率",
    colCatch: "主要條件",
    otherTagsHeading: "其他簽賬分類",
    otherIssuersHeading: "其他發卡行",
    noCards: "呢個分類暫時未有收錄卡種。",
  },
  faq: {
    metaTitle: "常見問題 — TapClause",
    metaDescription:
      "關於 TapClause 嘅常見問題：係咪會排名、要唔要俾卡號或登入、數字準唔準、支援邊啲 AI 助手、資料點樣更新。",
    eyebrow: "常見問題",
    heading: "常見問題",
    lede: "關於 TapClause 點運作、資料來源、私隱邊界同支援邊啲 AI 助手嘅常見解答。",
    items: [
      {
        q: "TapClause 會唔會直接話我知邊張卡最好？",
        a: "唔會。TapClause 只提供回贈、上限同條款呢啲事實，由你嘅 AI 助手按你嘅消費同你手上嘅卡去比較，再話你知邊啲條件查唔到。",
      },
      {
        q: "要唔要俾卡號，或者登入？",
        a: "唔使。TapClause 唔收卡號、唔存你有咩卡、唔睇交易紀錄。你有咩卡，係你同 AI 助手之間嘅事。",
      },
      {
        q: "啲數字準唔準？",
        a: "大部分數字已經核實——每條已核實嘅紀錄都附發卡行條款連結同最後核實日期；未核實嘅會標明係示範數據。大額簽賬前，記得同發卡行確認。",
      },
      {
        q: "邊啲 AI 助手用得？",
        a: "Claude、ChatGPT、Cursor 等支援 MCP 連線或讀取網址嘅 AI 助手都用得。最簡單係喺主頁複製設定指令直接貼俾助手，或者喺助手設定加入連線網址。",
      },
      {
        q: "資料點樣更新？",
        a: "資料係預先整理好，唔會即時爬銀行網站。每次改動都要對住發卡行嘅頁面，經人手審批先會更新。",
      },
      {
        q: "要唔要註冊或者 API key？",
        a: "唔使。資料連線係公開嘅，唔使註冊、唔使 key。Source code 喺 GitHub，用 MIT 授權。",
      },
      {
        q: "TapClause 同發卡行有冇關係？",
        a: "冇。TapClause 係獨立開源項目，同任何發卡行都冇隸屬、合作或者贊助關係，最終條款以發卡行官方公佈為準。",
      },
      {
        q: "TapClause 有冇公開嘅香港信用卡 API 或者數據集（Dataset）？",
        a: "有。POST https://tapclause.com/mcp 係公開、免註冊、無狀態嘅 Streamable HTTP MCP 端點，亦可以直接當普通 JSON-RPC HTTP API 呼叫。如果你想睇本地開發用嘅 SQL 快照，GitHub 上有 MIT 授權嘅 seed/seed.sql（只供開發參考，並非即時資料來源）。",
      },
      {
        q: "冇裝 MCP client 可唔可以用 curl、Python 或自訂 Agent 接駁 TapClause？",
        a: "可以。/mcp 係無狀態 HTTP 端點，唔需要 initialize handshake，用 curl、Python 或伺服器端 runtime POST JSON-RPC 就可以拎到結構化結果；由瀏覽器頁面發出（本機 loopback 開發除外）嘅請求會被拒絕。詳細範例可以睇開發者指南（/developers）。",
      },
    ],
  },
  manual: {
    eyebrow: "開始使用",
    heading: "手動設定",
    sub: "最簡單係複製上面段指令直接貼俾你嘅 AI 助手；如果想喺助手設定手動加連線，直接貼下面條網址就得。",
    skillTitle: "方法一：俾助手讀設定說明",
    skillBody: "支援讀取網址嘅 AI 助手（例如 ChatGPT、Claude），可以直接叫佢睇呢條連結嚟查卡。",
    mcpTitle: "方法二：貼上連線網址（MCP）",
    mcpBody: "公開、免註冊，貼落支援 MCP 嘅 AI 助手設定就用得。",
    jsonToggle: "進階／CLI 設定（JSON）",
  },
  footer: {
    note: "信用卡條款成日變，大額消費前記得同發卡行確認。TapClause 係獨立開源項目，同任何發卡行都冇隸屬或合作關係。",
    cards: "覆蓋卡表",
    guides: "信用卡指南",
    faq: "常見問題",
    developers: "開發者 / MCP API",
  },
  developers: {
    metaTitle: "香港信用卡 MCP Server 與無狀態 HTTP API — TapClause 開發者指南",
    metaDescription:
      "免費、免 auth、無狀態嘅香港信用卡事實 MCP Server 同 JSON-RPC HTTP API。支援 Claude Desktop、Cursor、VS Code、curl 與伺服器端 runtime，只提供核實條款事實，唔做排名。",
    eyebrow: "開發者 / MCP API",
    heading: "香港信用卡 MCP Server 與 HTTP API",
    lede: "POST https://tapclause.com/mcp 係公開、免註冊、無狀態（stateless）嘅 Streamable HTTP MCP 端點。支援任何 MCP client，亦可以直接用普通 HTTP（curl／伺服器端 fetch）呼叫，拎取核實過嘅香港信用卡回贈率、上限、年費同排除條款。",
    connectHeading: "快速接駁（免 API Key）",
    mcpClientTitle: "MCP Client 設定（Claude Desktop／Cursor／VS Code／Windsurf）",
    mcpClientNote: "貼入支援 Streamable HTTP 嘅 MCP client 設定檔就用得，唔使申請 key 或登入。",
    rawHttpTitle: "直接用 Raw HTTP（curl — 唔使 MCP Client）",
    rawHttpNote: "端點無狀態，唔使 initialize handshake。Header 必須同時帶 application/json 同 text/event-stream；回應係單一 SSE data: 行，parse 入面嘅 result.structuredContent 就係結構化結果。由瀏覽器頁面發出嘅請求會被拒絕（本機 loopback 開發除外），所以要喺 curl 或伺服器端 runtime 呼叫，唔好喺瀏覽器頁面直接 fetch。",
    fetchTitle: "JavaScript / TypeScript（fetch）",
    toolsHeading: "MCP 工具一覽",
    toolsNote: "以下工具清單由 skills/tapclause/SKILL.md 單一來源自動生成。列表工具只回傳精簡頁面並支援 limit；再用 get_card / get_term 按 id 跟進，唔會一次過回傳整個目錄。",
    colTool: "工具名稱",
    colWhen: "用途",
    colArgs: "主要參數",
    discoveryHeading: "機器發現端點與資料快照",
    discoveryNote: "TapClause 嘅即時事實存喺 Cloudflare D1，經人手審批更新；以下端點方便 AI Agent 自動發現，GitHub 亦提供 MIT 開發快照。",
    seedNote: "GitHub 上嘅 seed/seed.sql 係從生產環境匯出嘅開發快照（dev snapshot），並非即時資料來源（live source of truth）；生產查詢請直接呼叫 /mcp。",
    boundariesHeading: "邊界與公平使用（Fair Use）",
    boundariesItems: [
      "只提供事實，唔做排名：所有工具只回傳結構化條款同假設下嘅計算結果，邊張卡最抵由呼叫方（Caller）決定。",
      "唔收個人資料：冇登入、冇銀包狀態，請勿傳入卡號或交易紀錄。",
      "公平使用與無 SLA：公開免費服務設有盡力式（best-effort）每 IP 頻率限制，唔提供商業 SLA；高用量整合請自行快取或透過 MIT 原始碼自建。",
    ],
    linkMcp: "Remote MCP / HTTP 端點",
    linkServerCard: "MCP Server Card（JSON）",
    linkSkill: "Agent Skill（SKILL.md）",
    linkLlms: "llms.txt（精簡索引）",
    linkLlmsFull: "llms-full.txt（完整上下文）",
    linkContract: "完整 API 合約與錯誤碼（contract.md）",
    linkServerJson: "MCP Registry Manifest（server.json）",
    linkSeedSql: "開發快照（seed/seed.sql — MIT）",
  },
  guides: {
    metaTitle: "香港信用卡規則指南 — TapClause",
    metaDescription:
      "香港信用卡回贈同條款實戰指南：海外港幣交易費（CBF）同 DCC、Apple Pay／AlipayHK／PayMe 同 MCC、獎賞錢與里數換算、入賬日與回贈上限、發卡行慣例、年費豁免。零聯盟推廣。",
    eyebrow: "指南",
    heading: "香港信用卡規則指南",
    lede: "整理晒香港各間銀行最易中伏嘅共通玩法——由海外港幣手續費（CBF）、電子錢包 MCC、入賬日同上限，到積分里數同年費豁免，零聯盟推廣。",
    reviewedLabel: "核實日期",
    faqHeading: "香港人最常問",
    referenceHeading: "完整規則參考（英文原文）",
    referenceNote: "以下係 TapClause 內置嘅完整英文條款機制參考，方便核對銀行英文 T&C 原文。",
    referenceToggle: "展開完整規則參考",
    moreHeading: "更多香港信用卡指南",
    mcpCallout: {
      heading: "要按你手上嘅卡即時查最新條款同計回贈？",
      body: "呢頁講嘅係香港市場共通規則，唔係逐張卡嘅即時回贈數字（資料截至 {date}）。如果你想按銀包入面嘅卡並排計數、查上限同排除細則，可以直接接免費、免認證嘅 TapClause 俾你嘅 AI 助手用。",
      endpointLabel: "連線網址",
      toolsLabel: "即時工具",
      skillLabel: "Skill 說明",
      serverCardLabel: "MCP Server Card",
      llmsLabel: "llms.txt",
      setupCta: "1 分鐘設定你嘅 AI 助手 →",
    },
    items: {
      "settlement-and-fx": {
        title: "外幣簽賬、海外港幣交易費（CBF）同 DCC 陷阱",
        summary:
          "拆解本地港幣、海外商戶港幣（CBF）同外幣簽賬三大分類，點解喺 App Store、Netflix、Agoda、淘寶用港幣俾錢會收手續費，以及海外碌卡點避開 DCC。",
        faqs: [
          {
            q: "喺 App Store、Netflix、Spotify、Agoda 或淘寶用港幣俾錢，點解都會收手續費（CBF）？",
            a: "因為商戶註冊地或收單行喺香港以外。就算賬單顯示港幣（HKD），只要結算屬於海外商戶港幣（hkd_outside_hk），Visa 同 Mastercard 通常會收跨境港幣交易費（CBF），而且呢類簽賬往往同時唔計外幣簽賬額外回贈。",
          },
          {
            q: "去日本或海外旅行碌卡，店員問用港幣（DCC）定當地貨幣結算，應該點揀？",
            a: "一般應揀當地貨幣（例如 JPY、USD、EUR）。揀港幣即係動態貨幣轉換（DCC），商戶收單行會用較差匯率加價，同時交易仍可能被視為海外港幣（hkd_outside_hk），隨時收埋 CBF 又攞唔到外幣回贈。",
          },
          {
            q: "外幣簽賬回贈點計實收淨額？",
            a: "唔好淨係睇宣傳回贈百分比。外幣簽賬（non_hkd）通常有外幣交易手續費，實際淨回贈要將基本＋額外回贈減去該卡嘅外幣手續費，再確認有冇簽賬下限同上限。用 TapClause 嘅 score_candidates 同 get_term 可以逐條核對。",
          },
        ],
      },
      "wallets-and-mcc": {
        title: "電子錢包（Apple Pay／AlipayHK／PayMe）、MCC 同繳費排除",
        summary:
          "點解用 Apple Pay 拍卡、AlipayHK／WeChat Pay HK、PayMe、八達通自動增值（AAVS）或者交稅交保費成日冇回贈，以及商戶類別碼（MCC）點影響合資格簽賬。",
        faqs: [
          {
            q: "用 Apple Pay、Google Pay 拍卡，計實體簽賬定網上簽賬？",
            a: "視乎交易場景同發卡行定義：實體店拍卡（NFC）多數屬流動支付／實體感應式簽賬，唔一定當網上簽賬；喺 App 或網頁入面用 Apple Pay 付款先較常被視為網上簽賬，具體要查每張卡嘅 channel 同 exclusion 條款。",
          },
          {
            q: "AlipayHK、WeChat Pay HK、PayMe 轉賬同八達通自動增值（AAVS）有冇回贈？",
            a: "好多香港信用卡會將電子錢包增值、P2P 轉賬或八達通自動增值列為不合資格簽賬，或者大幅降低回贈率同設獨立上限。唔同銀行對「經錢包俾錢買嘢」同「轉賬／增值」嘅處理亦可以完全唔同。",
          },
          {
            q: "交稅、交保費、交水電煤點解成日計唔到回贈？",
            a: "發卡行靠商戶類別碼（MCC）同繳費渠道識別交易：網上銀行繳費（e-banking bill payment）、稅務局、保險、政府機構同公用事業通常落入銀行嘅標準排除清單，必須查該卡嘅 mcc 同 exclusion 條款先作準。",
          },
        ],
      },
      "posting-caps-windows": {
        title: "簽賬日 vs 入賬日、回贈上限週期、登記同先到先得名額",
        summary:
          "解構香港信用卡最易白碌嘅時間陷阱：月尾簽賬跨月入賬點計、曆月定月結單週期計 cap、推廣登記限期、先到先得名額，以及唔同優惠可唔可以疊加。",
        faqs: [
          {
            q: "月尾碌卡，回贈上限係計「簽賬日」定「入賬日」？",
            a: "每間銀行同每個推廣都唔同，好多優惠會要求喺推廣期內「簽賬」並且喺指定限期內「入賬」。月尾最後兩三日簽賬好容易下個月先入賬，如果計入賬日就會佔用下一個週期嘅上限，甚至錯過推廣期。",
          },
          {
            q: "每月回贈上限係按「曆月」定「月結單週期」重置？",
            a: "兩者喺香港都好常見：曆月即每月 1 號至月尾重置；月結單週期就跟你張卡嘅截數日重置。如果未確認自己今期已經簽咗幾多，AI 助手唔應該假設你仲有額度，而係要提醒你核對剩餘 cap。",
          },
          {
            q: "同一張卡有兩個優惠，可唔可以疊加賺盡？",
            a: "唔一定。部分卡嘅推廣屬於互斥組別（exclusive_group），同一筆簽賬只會按優先次序套用其中一個率，或者需要先喺銀行 App 登記同符合先到先得名額，唔係全部回贈都可以直接相加。",
          },
        ],
      },
      "reward-currencies": {
        title: "香港信用卡回贈單位：獎賞錢、DBS$、+FUN、yuu 積分同里數估值",
        summary:
          "比較現金回贈、銀行積分池（獎賞錢、DBS$、+FUN Dollars、yuu）同飛行里數（Asia Miles、Avios、KrisFlyer）嘅換算邏輯，以及點設定每點估值比較唔同卡。",
        faqs: [
          {
            q: "獎賞錢（RC）、DBS$、+FUN Dollars 同直接現金回贈有咩分別？",
            a: "佢哋一般有固定現金抵銷面值，但同時可以轉去里數或其他獎賞計劃，實際價值視乎你點換。例如同一筆獎賞錢直接找卡數同轉 Asia Miles 嘅價值可以唔同，亦可能受兌換手續費或最低兌換額影響。",
          },
          {
            q: "里數卡（Asia Miles／Avios）同現金回贈卡點樣公平比較？",
            a: "要先定好你心目中每 1 里嘅港幣估值（例如喺 score_candidates 傳入 assumptions.hkd_per_point）。唔同人換經濟艙定商務艙估值差好遠，TapClause 唔會幫你硬定一個標準價，而係按你嘅假設計返等值港幣回贈。",
          },
          {
            q: "yuu 積分點計回贈率？",
            a: "yuu 積分有獨立嘅點數比例同兌換門檻，宣傳寫嘅「X 倍積分」唔等同 X% 現金回贈。比較前要先換算成實際港幣價值，再留意有冇指定商戶或簽賬下限限制。",
          },
        ],
      },
      "issuer-conventions": {
        title: "香港發卡行與卡組織慣例：滙豐、星展、恒生、銀聯雙幣卡與 AE",
        summary:
          "橫跨多張卡嘅發卡行共通結構：滙豐「最紅自主獎賞」分配、星展 Card+ 一扣即享、恒生 +FUN Dollars、銀聯雙幣卡結算，以及 Visa／Mastercard／American Express 差異。",
        faqs: [
          {
            q: "滙豐「最紅自主獎賞」（賞滋味／賞世界等）係點運作？",
            a: "持卡人要自行揀選點樣分配額外獎賞錢倍數去指定簽賬類別（例如賞滋味、賞家居、賞享受、賞購物、賞世界），而且分配通常有年度更改限制。唔知用戶點分配，就唔可以假設一定有最高倍數。",
          },
          {
            q: "銀聯雙幣卡（UnionPay Dual Currency）同 Visa／Mastercard 有咩最大分別？",
            a: "銀聯雙幣卡通常設有港幣同人民幣兩個賬戶，內地人民幣消費直接以人民幣入賬而免卻外幣轉換費；海外其他外幣交易嘅收費同結算規則亦同 Visa／Mastercard 唔同，但商戶受理範圍要視乎當地支援。",
          },
          {
            q: "附屬卡簽賬嘅回贈同上限係獨立計定同主卡合併？",
            a: "香港大多數銀行會將主卡同附屬卡嘅簽賬及回贈上限合併喺主卡賬戶計算，但個別迎新或推廣可能排除附屬卡，查條款時要留意 eligibility 限制。",
          },
        ],
      },
      "annual-fees-waivers": {
        title: "香港信用卡年費同豁免年費（Waiver）實戰",
        summary:
          "拆解香港信用卡常見年費豁免做法：首年免年費、語音熱線自動豁免、聯絡客服申請、理財戶口級別豁免，以及 TapClause 點樣用 waiver_policy 標示。",
        faqs: [
          {
            q: "香港信用卡收咗年費，係咪打電話就可以豁免（waive）？",
            a: "好多常見卡都可以透過銀行語音熱線、App 或客服申請豁免，但唔係張張卡都必然批。部分高階卡、里數卡或無達標簽賬嘅卡未必肯免，或者會要求你補簽指定金額先肯退回年費。",
          },
          {
            q: "TapClause 入面嘅 waiver_policy 各個狀態代表咩？",
            a: "TapClause 會按官方公開條款標示年費政策（例如首年免年費、達標免年費、按理財戶口條件免年費、或需向發卡行查詢申請），唔會將網民經驗當成銀行保證，方便你同 AI 助手分清邊啲寫明喺 T&C、邊啲要自己問銀行。",
          },
          {
            q: "為免年費而剪卡前有咩要注意？",
            a: "剪卡前要檢查清楚張卡有冇未用完嘅積分／獎賞錢／現金回贈、未完成嘅分期付款、自動轉賬，以及迎新獎賞嘅持有期（clawback 條款），避免剪卡後被銀行扣回迎新禮品價值。",
          },
        ],
      },
      "welcome-offers-cooling-off": {
        title: "香港信用卡迎新優惠、冷河期（過冷河）同合資格簽賬防伏指南",
        summary:
          "拆解香港信用卡迎新 T&C 嘅共通結構：新客戶（全行 vs 單卡）同冷河期起計點、八達通／電子錢包／保費／繳費排除項、批核日計時同提早剪卡扣回（clawback）。",
        faqs: [
          {
            q: "「過冷河」係點計？由剪卡嗰日定批核嗰日開始計？",
            a: "各間銀行規定唔同，常見會以「申請日」或「批核日」反推過去指定月數內有冇持有該行（或該卡）主卡，而取消起計點通常以銀行正式完成取消確認日為準，唔係你打電話申請剪卡嗰日。申請前一定要核對該次推廣嘅官方迎新條款。",
          },
          {
            q: "迎新「合資格簽賬」通常唔包邊類交易？",
            a: "大部分香港信用卡迎新條款都會排除電子錢包轉賬或增值（PayMe、AlipayHK、WeChat Pay HK）、八達通自動增值（AAVS）與手動增值、網上銀行繳費、交稅、保費、現金透支、以及退款或未入賬交易。",
          },
          {
            q: "TapClause 有冇收錄各張卡嘅即時迎新禮品同冷河期月數？",
            a: "冇。TapClause D1 只收錄日常簽賬回贈比率、上限、排除條款同年費政策，唔收錄易變嘅即時迎新推廣表；本指南只提供通用防伏檢查清單，具體金額與月數請以發卡行最新迎新 T&C 為準。",
          },
        ],
      },
      "northbound-mainland-spend": {
        title: "北上消費信用卡攻略：AlipayHK、內地支付寶／微信綁卡與銀聯雙幣卡結算規則",
        summary:
          "拆解香港人北上消費 4 種付款路徑嘅結算貨幣、手續費疊加同回贈分類：AlipayHK／WeChat Pay HK 跨境、內地版綁香港 Visa／Mastercard、銀聯雙幣卡人民幣直扣，同美團／高鐵伏位。",
        faqs: [
          {
            q: "北上用 AlipayHK 或 WeChat Pay HK 掃碼，計唔計「海外簽賬」或「外幣簽賬」？",
            a: "通常唔計。香港版電子錢包會先喺錢包內將人民幣兌成港幣，再向香港信用卡扣本地港幣（local_hkd）電子錢包簽賬，唔會觸發外幣簽賬（non_hkd）回贈，部分卡更可能將電子錢包排除於基本回贈之外。",
          },
          {
            q: "內地版支付寶／微信支付綁香港 Visa 或 Mastercard 有咩手續費伏位？",
            a: "單筆簽賬超過內地平台免手續費門檻時，平台可能會收取外卡服務費（常見約 3%，以 App 實時顯示為準），同時香港發卡行亦會按人民幣外幣結算收取外幣交易手續費（fx_fee），兩重收費疊加隨時大過回贈。",
          },
          {
            q: "北上用銀聯雙幣卡同 Visa／Mastercard 有咩最大分別？",
            a: "銀聯雙幣卡喺內地以人民幣結算時會直接入人民幣戶口，一般唔收外幣兌換手續費，亦避開 Visa／Mastercard 嘅港幣跨境費；但要留意人民幣戶口需另行以人民幣或指定渠道還款，同埋各卡對人民幣簽賬嘅上限條款。",
          },
        ],
      },
      "japan-and-ota-booking": {
        title: "日本旅行、Suica 增值同旅遊平台（Agoda／Trip.com／Klook）簽賬規則與 CBF 陷阱",
        summary:
          "拆解香港人去日本旅行同喺海外 OTA 訂機票酒店嘅簽賬機制：實體碌卡 vs Apple Pay Suica／PASMO／ICOCA 增值、PayPay（AlipayHK／八達通 App）跨境、日本退稅匯差，同 OTA 港幣結算 CBF 伏位。",
        faqs: [
          {
            q: "喺香港或日本用 Apple Pay 增值 Suica／PASMO／ICOCA，計實體海外定網上簽賬？",
            a: "Suica／PASMO／ICOCA 屬於手機 App 內日圓增值（non_hkd），唔係實體店海外 POS 簽賬。唔同銀行分類差異好大：有啲當外幣網購或日本簽賬，亦有銀行歸類為交通／電子錢包增值而排除回贈，碌之前要查清楚該卡嘅 channel 同 exclusion 條款。",
          },
          {
            q: "喺 Agoda、Booking.com、Trip.com 或 Klook 用港幣俾錢，點解都會中手續費？",
            a: "呢類海外旅遊平台好多時商戶收單行註冊喺香港以外，就算揀港幣結算，喺 Visa／Mastercard 系統入面都屬於「海外商戶港幣簽賬（hkd_outside_hk）」，除咗可能觸發跨境港幣交易費（CBF，常見約 1%），亦因為唔係外幣結算而食唔到外幣回贈。",
          },
          {
            q: "日本用 PayPay 二維碼（經 AlipayHK 或八達通 App）俾錢，計唔計日本外幣簽賬回贈？",
            a: "唔計。經 AlipayHK 掃 PayPay 會先兌成港幣再扣信用卡本地電子錢包；經八達通 App（八達通銀包或手機八達通）掃 PayPay 則係扣港幣八達通餘額，信用卡回贈只取決於上游增值（如 AAVS／手機八達通增值）條款——兩者都唔屬於日圓外幣（non_hkd）簽賬。",
          },
        ],
      },
      "bills-tax-insurance": {
        title: "香港信用卡交稅、交保費、水電煤、學費與交租平台繳費規則",
        summary:
          "拆解同一張賬單用 4 種渠道（網上銀行繳費、商戶官網直碌、信用卡自動轉賬、第三方交租／繳費平台）嘅分類差異，同交稅、保費、醫療、商戶免息分期嘅常見排除伏位。",
        faqs: [
          {
            q: "用網上銀行繳費（e-banking）交稅、交保費或水電煤，點解通常冇回贈？",
            a: "網上銀行繳費行銀行內部繳費渠道而非一般零售簽賬，大多數信用卡都會將佢排除於基本回贈同迎新簽賬之外；除非該卡設有指定繳費回贈，或者銀行推出要額外登記嘅季節性交稅推廣。",
          },
          {
            q: "喺保險公司官網直接碌卡交保費，同經銀行 e-banking 交保費有咩分別？",
            a: "官網直碌會傳遞保險商戶嘅 MCC，而 e-banking 屬於銀行繳費渠道。不過好多銀行亦會直接按保險 MCC 排除或另設較低上限，首年保費、續保同儲蓄／投資相連保單嘅處理亦可能唔同，交費前要核對該卡嘅 mcc 同 exclusion 條款。",
          },
          {
            q: "經第三方平台（如 KeyChain Pay、RentSmart）用信用卡交租，點計有冇著數？",
            a: "第三方交租平台會收取百分比服務費，而且交易會以平台或物業管理相關 MCC 入賬。計淨回報時一定要先扣除平台實時手續費，並核對發卡行有冇將該類平台或繳費 MCC 排除於回贈之外。",
          },
        ],
      },
      "hk-everyday-mcc-traps": {
        title: "香港日常消費 MCC 灰區：外賣平台、酒店餐廳、百貨超市與網購超市陷阱",
        summary:
          "拆解香港最常中伏嘅日常商戶分類邊界：KeeTa／Foodpanda 外賣計網購定餐飲、酒店餐廳／餅店／快餐餐飲排除、SOGO／一田／AEON 百貨內超市、HKTVmall／PNS 網購超市，同 Apple Store 預授權。",
        faqs: [
          {
            q: "喺 KeeTa 或 Foodpanda 叫外賣，計「網上簽賬」定「餐飲簽賬」？",
            a: "唔同發卡行分類唔同：有啲按網上簽賬計、有啲按餐飲計，亦有銀行排除特定外賣平台或經電子錢包（如 AlipayHK）付款嘅交易；同時要留意平台結算地有冇機會觸發海外港幣（hkd_outside_hk）手續費。",
          },
          {
            q: "點解喺酒店餐廳食飯、或者買餅／快餐，有時食唔到信用卡餐飲回贈？",
            a: "酒店內餐廳嘅終端機好多時沿用酒店住宿 MCC 而非獨立食肆 MCC，而餅店、快餐同酒樓宴會亦常見被銀行列明排除於餐飲額外回贈之外。碌之前要睇清楚該卡餐飲條款嘅 mcc 同 exclusion 細節。",
          },
          {
            q: "去 SOGO、一田、AEON 超市或者 HKTVmall／PNS 網購，計唔計超市回贈？",
            a: "百貨公司內設超市成日以百貨公司 MCC 入賬，未必命中純超市 MCC 條件；而 HKTVmall、PNS 等網購超市則視乎銀行將佢歸類為網上簽賬、超市定指定商戶白名單（merchant_list），建議用 TapClause 帶埋商戶名查清楚。",
          },
        ],
      },
    },
  },
  notFound: {
    title: "搵唔到呢頁",
    body: "條 link 可能打錯咗，或者頁面已經搬咗。",
    home: "返主頁",
  },
};

export type UI = typeof zhHK;
