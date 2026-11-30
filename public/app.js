const colors = {
  BOT: "#2f7f91",
  RVI: "#3e6fc4",
  DXYZ: "#7357b8",
  VCX: "#24875a",
  "8105": "#d2861d",
  "3350": "#d14a61",
};

const SEC_FORMS = {
  "424B2": { ja: "目論見書補足 (424B2)", en: "Prospectus Supplement (424B2)" },
  "424B3": { ja: "訂正目論見書 (424B3)", en: "Prospectus Supplement (424B3)" },
  "497": { ja: "目論見書補足 (497)", en: "Fund Prospectus Supplement (497)" },
  "497AD": { ja: "ファンド広告資料 (497AD)", en: "Fund Advertising Material (497AD)" },
  "497K": { ja: "交付目論見書 (497K)", en: "Summary Prospectus (497K)" },
  "N-2": { ja: "募集登録届出書 (N-2)", en: "Registration Statement (N-2)" },
  "N-2/A": { ja: "募集登録届出書・訂正 (N-2/A)", en: "Registration Statement Amendment (N-2/A)" },
  "N-CSR": { ja: "年次運用報告書 (N-CSR)", en: "Annual Shareholder Report (N-CSR)" },
  "N-CSRS": { ja: "半期運用報告書 (N-CSRS)", en: "Semi-Annual Shareholder Report (N-CSRS)" },
  "N-PORT": { ja: "月次ポートフォリオ報告 (N-PORT)", en: "Monthly Portfolio Report (N-PORT)" },
  "3": { ja: "役員・大株主 持分初回報告 (Form 3)", en: "Initial Insider Ownership (Form 3)" },
  "4": { ja: "役員・大株主 持分変動報告 (Form 4)", en: "Insider Ownership Change (Form 4)" },
  "144": { ja: "制限付株式売却届出 (Rule 144)", en: "Restricted Stock Sale Notice (Rule 144)" },
  "40-17F2": { ja: "資産保管証明 (40-17F2)", en: "Custodian Certificate (40-17F2)" },
  "POS EX": { ja: "登録届出書の事後修正 (POS EX)", en: "Post-Effective Amendment (POS EX)" },
  "8-K": { ja: "臨時報告書 (8-K)", en: "Current Report (8-K)" },
  "10-K": { ja: "年次報告書 (10-K)", en: "Annual Report (10-K)" },
  "10-Q": { ja: "四半期報告書 (10-Q)", en: "Quarterly Report (10-Q)" },
  "D": { ja: "私募発行届出 (Form D)", en: "Private Offering Notice (Form D)" },
  "SC 13D": { ja: "大量保有報告 (SC 13D)", en: "Beneficial Ownership Report (SC 13D)" },
  "SC 13G": { ja: "大量保有報告 (SC 13G)", en: "Beneficial Ownership Report (SC 13G)" },
};

function formLabel(code) {
  if (!code) return null;
  const key = String(code).trim().toUpperCase().replace(/^FORM\s+/, "");
  const entry = SEC_FORMS[key];
  return entry ? entry[state.lang] || entry.en : null;
}


function displaySummary(event) {
  if (state.lang === "ja" && event.summaryJa) return event.summaryJa;
  if (state.lang === "en" && event.summaryEn) return event.summaryEn;
  return tx(event.summary);
}

function displayWhy(event) {
  if (state.lang === "ja" && event.whyJa) return event.whyJa;
  if (state.lang === "en" && event.whyEn) return event.whyEn;
  return tx(event.why);
}

function displayTitle(event) {
  // ビルド時に付与された翻訳（EN⇄JA）を表示言語に合わせて優先
  if (state.lang === "ja" && event.titleJa) return event.titleJa;
  if (state.lang === "en" && event.titleEn) return event.titleEn;
  const raw = String(event.title || "").trim();
  const m = raw.match(/^([A-Z0-9\/\- ]{1,10}):\s*(.*)$/i);
  if (m) {
    const label = formLabel(m[1]);
    if (label) {
      const rest = m[2].trim();
      const restIsForm = !rest || formLabel(rest) || rest.toUpperCase() === m[1].trim().toUpperCase();
      return restIsForm ? label : `${label}: ${rest}`;
    }
  }
  return formLabel(raw) || raw;
}

// ---------- i18n ----------

const LANG_KEY = "irt-lang";

const I18N = {
  en: {
    docTitle: "Market Impact Dashboard",
    appTitle: "Market Impact Dashboard",
    appPurpose: "Tracks how IR, news, KOL posts, podcasts and founder communications move each stock's price and attention.",
    newsHint: "Official IR plus independent signals — Founder, KOL, Podcast, Investor — in time order (newest first).",
    impactHint: "Ranked by price / volume impact, not by date. Each catalyst's move at Day 0 / +1 / +3 / +5 / +10 trading days.",
    alertsHint: "Sharp moves with no identified official catalyst — newest first. Flagged for follow-up.",
    defsHint: "How the metrics and labels on this dashboard are defined.",
    dataUpdated: "Data updated",
    tickersTitle: "Tickers",
    thresholdTitle: "Unattributed move detection",
    chartTitle: "Price / Volume / Catalysts",
    legendCandle: "Candles",
    legendMa5: "MA5",
    legendMa20: "MA20",
    legendMnav: "mNAV",
    legendVol: "Volume",
    legendS: "S Disclosure",
    legendA: "A Official/principal X",
    legendB: "B Media",
    legendAlert: "Unattributed",
    tabChart: "Chart",
    tabNews: "News",
    tabImpact: "Impact",
    tabGlobal: "All Tickers",
    tabAlerts: "Unattributed",
    tabDefs: "Defs",
    newsTitle: "News timeline",
    filterAll: "All",
    filterA: "A: Official/primary",
    filterB: "B: Curated media",
    filterImpact: "★ High impact",
    filterAShort: "Official",
    filterBShort: "Media",
    filterImpactShort: "Reaction",
    impactTitle: "Top impact for this ticker",
    globalTitle: "Official-catalyst rankings (all tickers)",
    globalNote: "SEC, IR, official sites, official X, and principals' own X take priority. Media URLs are never treated as official catalysts.",
    alertsTitle: "Unexplained moves (no identified catalyst)",
    defsTitle: "Rank & evidence definitions",
    colGain: "Official catalysts: gains",
    colDrop: "Official catalysts: drops",
    colVol: "Official catalysts: volume ≥2x avg",
    heroClose: "Last close",
    heroChange: "Day change",
    heroAvg5: "Avg +5d after catalysts",
    heroMaxVol: "Max volume (vs 20d avg)",
    heroMnav: "mNAV",
    heroMnavAsOf: "mNAV · NAV as of",
    heroNav: "NAV holdings",
    heroMarketCap: "Market cap",
    jobStatusTitle: "Collection jobs",
    jobStatusUpdated: "Updated",
    jobStatusNone: "No job runs recorded yet.",
    statPeriod: "Period",
    statReturn: "Period return",
    statOHLC: "Latest OHLC",
    statHiLo: "High / Low",
    statAvgVol: "Avg volume",
    statEvents: "Catalysts shown",
    axisPrice: "Price",
    axisMnav: "mNAV",
    axisVolume: "Volume",
    day0: "Day 0",
    day1: "+1d",
    day3: "+3d",
    day5: "+5d",
    day10: "+10d",
    viewDetails: "View details",
    viewOnChart: "Click: show on chart",
    whyMatters: "Why it matters",
    relevance: "Reaction",
    relHigh: "High",
    relMid: "Mid",
    relLow: "Low",
    relDirMatch: "direction consistent",
    relDirMismatch: "direction mismatch",
    relNegLens: "read as negative news",
    axisRelevance: "Reaction (High ≥70 only)",
    relEcho: "may be an echo of official material 1-3 days earlier",
    afterRelease: "after release",
    medSec: "SEC filing",
    medIr: "IR / TDnet",
    medWire: "Official release",
    medOfficialX: "Official X",
    medInsiderX: "Founder / Insider",
    medInvestor: "Investor signal",
    medKol: "KOL",
    medOfficialSite: "Official site",
    medPodcast: "Podcast",
    medMedia: "Media",
    priceReaction: "Price reaction (vs prior close)",
    reactionStart: "Reaction start",
    reactionShiftNote: "After-close release → reaction starts next session",
    timingPreOpen: "Pre-open",
    timingIntraday: "Intraday",
    timingAfterClose: "After-close",
    day0Def: "Day 0 = the first trading session the market can react to the release (pre-open/intraday = same day; after-close = next session).",
    evidence: "Evidence",
    openSource: "Open source ↗",
    showOnChart: "Show on chart",
    volMult: "Volume",
    events: "events",
    unattributed: "no catalyst",
    close: "Close",
    volume: "Volume",
    volumeMultiple: "Volume multiple",
    nearbyEvents: "Nearby events",
    nearbyAttention: "Attention/followup",
    nextDayIr: "IR next session",
    candidatesLabel: "Investigation candidates (unverified - check before trusting)",
    nextDayIrHint: "An official disclosure followed the next session - possible front-running; judge causality yourself",
    unit: "",
    emptyEvents: "No events match the filter.",
    emptyRank: "Nothing to calculate.",
    emptyAlerts: "No large unexplained moves under the current thresholds.",
    emptyPrice: "No price data.",
    noTitle: "Untitled",
    noRole: "Role unclassified",
    noSource: "No source",
    noProof: "No evidence",
    unclassified: "Unclassified",
    profileTitle: "Fund profile & portfolio",
    profileHint: "Tap the name to see the portfolio",
    portfolioBtn: "Portfolio",
    strategyLabel: "Strategy",
    portfolioLabel: "Holdings by net asset value",
    portfolioInvestment: "Investments",
    portfolioCash: "Cash & cash equivalents",
    portfolioRank: "#",
    portfolioHolding: "Holding",
    portfolioWeight: "NAV %",
    portfolioValue: "Value ($M)",
    portfolioAsOf: "As of",
    portfolioFiledAt: "Filed",
    portfolioSource: "SEC filing ↗",
    portfolioDisclosureName: "Disclosure name",
    portfolioNportNote: "Based on the latest public Form NPORT-P.",
    portfolioSemiannualNote: "Updated semiannually from Form N-CSRS; percentages are calculated from disclosed fair values ÷ net assets.",
    treasuryHoldingsLabel: "Digital-asset treasury holdings",
    treasuryQuantity: "Quantity",
    treasuryPrice: "Current price",
    treasuryMarketValue: "Current value",
    treasuryCostBasis: "Acquisition cost",
    treasuryUnrealized: "Unrealized P/L",
    treasuryPriceAt: "Price observed",
    treasuryNote: "Holdings and acquisition cost use the latest official disclosure. Current value is quantity × latest market price.",
    treasurySource: "Official disclosure ↗",
    portfolioFallback: "Percentage data is unavailable or stale. Showing the existing official-disclosure list.",
    noPortfolio: "No portfolio companies.",
    compareTitle: "Impact × no-catalyst by ticker",
    compTicker: "Ticker",
    compMarket: "Market",
    compEvents: "Events",
    compOfficial: "Official (S/A)",
    compBest: "Max +5d after official",
    compAlerts: "No-catalyst (initial move)",
    compDates: "No-catalyst dates",
    initialMove: "Initial move",
    defsDevNote: "Developer reference — a mirror of the collection/judgment spec, not a product page.",
    analystTitle: "Analyst notes",
    analystSub: "AI-written analysis, grounded in real data — IR, disclosures, SEC filings and APIs. Multi-angle, updated over time.",
  },
  ja: {
    docTitle: "マーケットインパクト・ダッシュボード",
    appTitle: "マーケットインパクト・ダッシュボード",
    appPurpose: "IR・ニュース・KOL投稿・Podcast・Founder発信が、各銘柄の株価と注目度に与える影響を追う。",
    newsHint: "公式IRに加え、Founder・KOL・Podcast・投資家シグナルを独立カテゴリで時系列表示（新しい順）。",
    impactHint: "日付順でなく株価・出来高インパクト順。各材料の Day0 / +1 / +3 / +5 / +10 営業日の変化。",
    alertsHint: "公式材料が特定できない急変動（新しい順）。後追い調査の対象。",
    defsHint: "本ダッシュボードの指標・ラベルの定義。",
    dataUpdated: "データ更新",
    tickersTitle: "銘柄",
    thresholdTitle: "未特定検出",
    chartTitle: "株価・出来高・材料",
    legendCandle: "ローソク",
    legendMa5: "MA5",
    legendMa20: "MA20",
    legendMnav: "mNAV",
    legendVol: "出来高",
    legendS: "S 公式開示",
    legendA: "A 公式X・本人",
    legendB: "B メディア",
    legendAlert: "要因未特定",
    tabChart: "チャート",
    tabNews: "ニュース",
    tabImpact: "インパクト分析",
    tabGlobal: "全銘柄比較",
    tabAlerts: "要因未特定",
    tabDefs: "定義",
    newsTitle: "ニュース時系列",
    filterAll: "すべて",
    filterA: "A: 公式/一次情報",
    filterB: "B: 厳選メディア/出演",
    filterImpact: "★ 高インパクトのみ",
    filterAShort: "公式",
    filterBShort: "メディア",
    filterImpactShort: "市場反応",
    impactTitle: "この銘柄のインパクト上位",
    globalTitle: "全銘柄 公式材料ランキング",
    globalNote: "SEC/IR/公式サイト/公式X/関係者本人Xを優先。メディアURLは公式材料として断定しない。",
    alertsTitle: "材料不明の大幅変動",
    defsTitle: "ランク・取得根拠の定義",
    colGain: "公式材料の上昇",
    colDrop: "公式材料の下落",
    colVol: "公式材料の出来高 2倍以上",
    heroClose: "最新終値",
    heroChange: "前日比",
    heroAvg5: "材料後5日の平均騰落",
    heroMaxVol: "最大出来高（20日平均比）",
    heroMnav: "mNAV",
    heroMnavAsOf: "mNAV · NAV基準日",
    heroNav: "NAV保有額",
    heroMarketCap: "時価総額",
    jobStatusTitle: "収集ジョブ実行状況",
    jobStatusUpdated: "更新",
    jobStatusNone: "実行履歴はまだありません。",
    statPeriod: "表示期間",
    statReturn: "期間騰落率",
    statOHLC: "最新OHLC",
    statHiLo: "高値 / 安値",
    statAvgVol: "平均出来高",
    statEvents: "表示材料",
    axisPrice: "株価",
    axisMnav: "mNAV",
    axisVolume: "出来高",
    day0: "起点(D0)",
    day1: "+1営業日",
    day3: "+3営業日",
    day5: "+5営業日",
    day10: "+10営業日",
    viewDetails: "詳細を見る",
    viewOnChart: "クリックでチャート表示",
    whyMatters: "なぜ重要か",
    relevance: "市場反応",
    relHigh: "高",
    relMid: "中",
    relLow: "低",
    relDirMatch: "方向一致",
    relDirMismatch: "方向不一致",
    relNegLens: "ネガティブ材料として判定",
    axisRelevance: "市場反応（High≥70のみ表示）",
    relEcho: "直前1〜3日の公式材料の余波の可能性",
    afterRelease: "公開後",
    medSec: "SEC開示",
    medIr: "IR開示(TDnet)",
    medWire: "公式リリース",
    medOfficialX: "公式X",
    medInsiderX: "Founder/関係者",
    medInvestor: "投資家シグナル",
    medKol: "KOL",
    medOfficialSite: "公式サイト",
    medPodcast: "Podcast",
    medMedia: "メディア記事",
    priceReaction: "株価反応（前営業日終値比）",
    reactionStart: "反応起点",
    reactionShiftNote: "引け後発表 → 反応起点は翌営業日",
    timingPreOpen: "寄り前",
    timingIntraday: "場中",
    timingAfterClose: "引け後",
    day0Def: "Day0＝発表後に最初に市場が反応できる立会日（寄り前・場中＝当日／引け後＝翌営業日）。",
    evidence: "取得根拠",
    openSource: "原文を開く ↗",
    showOnChart: "チャートで表示",
    volMult: "出来高",
    events: "events",
    unattributed: "材料不明",
    close: "終値",
    volume: "出来高",
    volumeMultiple: "出来高倍率",
    nearbyEvents: "近接イベント",
    nearbyAttention: "認知/後追い",
    nextDayIr: "翌営業日にIR",
    candidatesLabel: "調査候補（未確定・要照合）",
    nextDayIrHint: "翌営業日に公式開示あり。先回りの可能性を含め因果の判断は人間が行う",
    unit: "件",
    emptyEvents: "条件に合うイベントがありません。",
    emptyRank: "計算対象がありません。",
    emptyAlerts: "現在の条件では材料不明の大幅変動日はありません。",
    emptyPrice: "株価データがありません。",
    noTitle: "タイトルなし",
    noRole: "役割未分類",
    noSource: "取得元なし",
    noProof: "根拠なし",
    unclassified: "未分類",
    profileTitle: "ファンド概要・ポートフォリオ",
    profileHint: "社名タップでポートフォリオ",
    portfolioBtn: "ポートフォリオ",
    strategyLabel: "戦略",
    portfolioLabel: "純資産に占める保有比率",
    portfolioInvestment: "投資先",
    portfolioCash: "現金等",
    portfolioRank: "順位",
    portfolioHolding: "保有先",
    portfolioWeight: "比率",
    portfolioValue: "評価額 ($M)",
    portfolioAsOf: "基準日",
    portfolioFiledAt: "提出日",
    portfolioSource: "SEC原文 ↗",
    portfolioDisclosureName: "開示名",
    portfolioNportNote: "最新の公開Form NPORT-Pに基づく。",
    portfolioSemiannualNote: "Form N-CSRSから半年ごとに更新。比率は開示評価額÷純資産額で算出。",
    treasuryHoldingsLabel: "デジタル資産の保有状況",
    treasuryQuantity: "保有数量",
    treasuryPrice: "現在価格",
    treasuryMarketValue: "現在時価",
    treasuryCostBasis: "取得総額",
    treasuryUnrealized: "含み損益",
    treasuryPriceAt: "価格取得時点",
    treasuryNote: "保有数量と取得額は最新の公式開示、現在時価は保有数量×最新市場価格で算出。",
    treasurySource: "公式開示 ↗",
    portfolioFallback: "比率データが未取得または古いため、既存の公式開示リストを表示しています。",
    noPortfolio: "ポートフォリオ企業なし。",
    compareTitle: "銘柄別 インパクト × 材料不明",
    compTicker: "銘柄",
    compMarket: "市場",
    compEvents: "表示材料",
    compOfficial: "公式(S/A)",
    compBest: "公式材料後 最大+5d",
    compAlerts: "材料不明（初動）",
    compDates: "材料不明の日付",
    initialMove: "初動",
    defsDevNote: "開発者向けリファレンス — 収集・判定仕様の写しであり、本番向けページではありません。",
    analystTitle: "アナリスト分析",
    analystSub: "AIによる分析。ただしIR・適時開示・SEC提出・API等の実データに基づく。多角的に解釈し時系列で追記。",
  },
};

// Japanese data values -> English (data pipeline is Japanese-first)
const JA2EN = {
  "S: 公式開示": "S: Official disclosure",
  "A: 公式X": "A: Official X",
  "A: 本人X": "A: Principal's X",
  "A: 公式/一次情報": "A: Official/primary",
  "A: 公式/関係者": "A: Official/insider",
  "B: 厳選メディア/出演": "B: Curated media/appearance",
  "B: 厳選メディア/記事": "B: Curated media/article",
  "B: 公式掲載メディア/出演": "B: Officially listed media/appearance",
  "主要材料候補（公式/公人）": "Primary catalyst candidate (official)",
  "メディア露出": "Media exposure",
  "公人言及/要確認": "Public-figure mention / unverified",
  "後追い解説/認知拡散": "Follow-up commentary / attention",
  "公式URL・SEC": "Official URL / SEC",
  "URLあり": "URL available",
  "TDnet開示PDF・URLあり": "TDnet disclosure PDF / URL",
  "raw一致・URLあり": "Raw match / URL",
  "保存URL一致": "Saved URL match",
  "URLあり・x_search raw未照合": "URL available",
  "公式URLあり": "Official URL",
  "公式情報で確認済み": "Verified via official source",
  "公式確認済み": "Officially verified",
  "TDnet公式開示で確認済み": "Verified via TDnet disclosure",
  "メタデータ確認済み（字幕未取得）": "Metadata verified (no transcript)",
  "メディア確認済み": "Verified via media",
  "公式サイト確認済み": "Verified via official site",
  "RoboStrategy公式Newsに掲載": "Listed on RoboStrategy official News",
  "Web/外部ソース": "Web/External",
  "IR/開示": "IR/Disclosure",
  "公式サイト/IR": "Official site/IR",
  "SEC提出書類": "SEC filing",
  "日本IR開示": "Japan IR disclosure",
  "YouTube/Podcast": "YouTube/Podcast",
  "公式X": "Official X",
  "関係者X": "Insider X",
  "SECに提出された公式書類。": "Official filing submitted to the SEC.",
  "公式材料未特定": "No official catalyst identified",
  "価格±10%以上": "|price| ≥ 10%",
  "価格3σ超（最低±15%）": "price > 3σ (≥15% floor)",
  "出来高20日平均比5倍以上": "volume ≥ 5× 20-day avg",
  "価格2σ超（最低±10%）かつ出来高3倍以上": "price > 2σ (≥10%) with volume ≥ 3×",
  "出来高20日平均比3倍以上": "volume ≥ 3× 20-day avg",
  "価格±7%以上かつ出来高2倍以上": "|price| ≥ 7% and volume ≥ 2×",
  "窓開け±5%以上かつ出来高前日比3倍以上": "opening gap ≥5% with volume ≥3× prev day",
  "連騰・公式材料未特定": "Streak up — no official catalyst",
  "連落・公式材料未特定": "Streak down — no official catalyst",
  "Bitcoin Japan（旧・堀田丸正）": "Bitcoin Japan",
  "公式確認済み（本人アカウント）": "Officially verified (personal account)",
  "公式リリース確認済み（フィード自動収集）": "Official release verified (auto-collected feed)",
  "公式リリース確認済み": "Official release verified",
  "公式リリース（フィード自動収集）": "Official release (auto-collected feed)",
  "メディア確認済み（複数社クロス確認）": "Verified via media (cross-checked)",
  "公式サイト確認済み（WebFetch裏取り）": "Verified via official site (WebFetch)",
  "公式サイト確認済み（寄り前発表）": "Verified via official site (pre-open release)",
  "未特定ニュース候補": "Unidentified news candidate",
  "高": "High",
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.en[key] ?? key;
}

const JA_DISPLAY = {
  "公式材料未特定": "材料不明（公式情報なし）",
  // 内部的な照合状態はユーザーに意味がないので簡略表示
  "URLあり・x_search raw未照合": "URLあり",
};

function tx(value) {
  const v = String(value ?? "").trim();
  if (state.lang === "ja") return JA_DISPLAY[v] || value;
  if (JA2EN[v]) return JA2EN[v];
  // 動的パターン: 「5営業日で+57.3%（期間内に公式材料なし）」
  const run = v.match(/^5営業日で([+\-\d.]+%)（期間内に公式材料なし）$/);
  if (run) return `${run[1]} over 5 sessions (no official material in window)`;
  // 動的パターン: 「バズ例外採用（137万imp）」→ 万を百万換算
  const buzz = v.match(/^バズ例外採用（([\d.]+)万imp）$/);
  if (buzz) return `Buzz exception (${(parseFloat(buzz[1]) / 100).toFixed(2)}M imp)`;
  return value;
}

function txParts(value, sep = " / ") {
  return String(value ?? "")
    .split(sep)
    .map((part) => tx(part.trim()))
    .join(sep);
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.title = t("docTitle");
  const map = {
    appTitle: "appTitle",
    appPurpose: "appPurpose",
    newsHint: "newsHint",
    impactHint: "impactHint",
    alertsHint: "alertsHint",
    defsHint: "defsHint",
    tickersTitle: "tickersTitle",
    thresholdTitle: "thresholdTitle",
    chartTitle: "chartTitle",
    newsTitle: "newsTitle",
    impactTitle: "impactTitle",
    globalTitle: "globalTitle",
    globalNote: "globalNote",
    alertsTitle: "alertsTitle",
    defsTitle: "defsTitle",
    impactGainH: "colGain",
    impactDropH: "colDrop",
    impactVolH: "colVol",
    globalGainH: "colGain",
    globalDropH: "colDrop",
    globalVolH: "colVol",
    defsDevNote: "defsDevNote",
    profileHint: "profileHint",
  };
  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key);
  });
  const legends = { legendMa5: "ma5Legend", legendMa20: "ma20Legend", legendMnav: "mnavLegend", legendS: "legendTriS", legendA: "legendTriA", legendB: "legendTriB", legendAlert: "alertLegend" };
  Object.entries(legends).forEach(([id, cls]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = `<i class="${cls}"></i>${escapeHtml(t(id))}`;
  });
  const tabKeys = { news: "tabNews", impact: "tabImpact", alerts: "tabAlerts", defs: "tabDefs" };
  document.querySelectorAll("#newsTabs button").forEach((button) => {
    button.textContent = t(tabKeys[button.dataset.pane] || button.dataset.pane);
  });
  const mobileTabKeys = { chart: "tabChart", news: "tabNews", impact: "tabImpact", alerts: "tabAlerts", defs: "tabDefs" };
  document.querySelectorAll("#mobileTabs button").forEach((button) => {
    button.textContent = t(mobileTabKeys[button.dataset.mview] || button.dataset.mview);
  });
  const filterLabels = { all: t("filterAll"), A: t("filterAShort"), B: t("filterBShort"), impact: t("filterImpactShort") };
  document.querySelectorAll(".filterButtons button").forEach((button) => {
    button.textContent = filterLabels[button.dataset.filter] ?? button.dataset.filter;
  });
  document.querySelectorAll("#langToggle button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
}

function initLang() {
  let saved = "en";
  try {
    saved = localStorage.getItem(LANG_KEY) || "en";
  } catch (error) {
    /* localStorage unavailable */
  }
  applyLang(saved === "ja" ? "ja" : "en");
  document.querySelectorAll("#langToggle button").forEach((button) => {
    button.onclick = () => {
      const next = button.dataset.lang === "ja" ? "ja" : "en";
      applyLang(next);
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch (error) {
        /* localStorage unavailable */
      }
      if (state.data) render();
    };
  });
}

function tickerLabel(item) {
  return state.lang === "ja" ? item.label : JA2EN[item.label] || item.label;
}

// ---------- 発表と株価の関連度スコア ----------
// 定義: 株価が動き、出来高が増えていれば関連性が高い。
// メディア/発表は基本ポジティブ目線（上がれば関連高）。
// ネガティブ語を含む材料は逆向き（下がれば関連高）。方向不一致は大幅減点。

const NEGATIVE_HINTS = [
  "下落", "急落", "訂正", "減損", "損失", "赤字", "中止", "延期", "撤回",
  "希薄化", "警告", "注意喚起", "売出", "課徴", "訴訟",
  "decline", "drop", "loss", "correction", "warning", "lawsuit", "delisting", "caution",
];

function isEchoCandidate(event) {
  // B/メディア/Podcast/バイラル系のみ対象: 直前1〜3日にAランク公式材料があれば余波の可能性
  const medium = mediumOf(event);
  const isSecondary = String(event.importance || "").startsWith("B") || medium === "media" || medium === "podcast";
  if (!isSecondary || !event.eventDate) return false;
  const item = state.data && state.data.tickerData[event.ticker];
  if (!item) return false;
  const day = new Date(String(event.eventDate).slice(0, 10));
  return item.events.some((other) => {
    if (other === event || !/^[SA]/.test(String(other.importance || "")) || !other.eventDate) return false;
    const diff = (day - new Date(String(other.eventDate).slice(0, 10))) / 86400000;
    return diff >= 1 && diff <= 3;
  });
}

function computeRelevance(event) {
  const text = `${event.title || ""} ${event.summary || ""}`.toLowerCase();
  const expectedNegative = NEGATIVE_HINTS.some((w) => text.includes(w.toLowerCase()));
  const day0 = event.day0Return;
  const move = day0 !== null && day0 !== undefined ? day0 : event.day1Return;
  if (move === null || move === undefined) {
    return { score: null, level: "low", expectedNegative, directionMatch: null };
  }
  const priceScore = Math.min(Math.abs(move) / 10, 1);
  const volScore = Math.min(Math.max(event.volumeMultiple || 0, 0) / 3, 1);
  const expectedSign = expectedNegative ? -1 : 1;
  const directionMatch = Math.abs(move) < 1 ? null : Math.sign(move) === expectedSign;
  const base = 0.55 * priceScore + 0.45 * volScore;
  const directionFactor = directionMatch === false ? 0.35 : 1;
  const score = Math.round(100 * base * directionFactor);
  const level = score >= 70 ? "high" : score >= 40 ? "mid" : "low";
  return { score, level, expectedNegative, directionMatch, echo: isEchoCandidate(event) };
}

function relevanceTag(event) {
  const rel = computeRelevance(event);
  if (rel.score === null) return "";
  const label = t(rel.level === "high" ? "relHigh" : rel.level === "mid" ? "relMid" : "relLow");
  const echoMark = rel.echo ? " ⟳" : "";
  const tip = rel.echo ? `${t("relevance")} / ${t("relEcho")}` : t("relevance");
  return `<span class="tag relTag rel-${rel.level}" title="${escapeHtml(tip)}">${escapeHtml(t("relevance"))} ${escapeHtml(label)} ${rel.score}${echoMark}</span>`;
}

function relevanceChip(event) {
  const rel = computeRelevance(event);
  if (rel.score === null) return "";
  const label = t(rel.level === "high" ? "relHigh" : rel.level === "mid" ? "relMid" : "relLow");
  const echoMark = rel.echo ? " ⟳" : "";
  return `<span title="${rel.echo ? escapeHtml(t("relEcho")) : ""}">${escapeHtml(t("relevance"))} <b class="rel-${rel.level}">${escapeHtml(label)} ${rel.score}${echoMark}</b></span>`;
}

// 同日複数イベントの代表選定: 公式性の高い順（SEC/IR/ワイヤー/公式サイト > 公式X > 本人X > Podcast > 記事）
const MEDIUM_PRIORITY = { sec: 0, ir: 0, wire: 0, officialSite: 0, officialX: 1, insiderX: 2, podcast: 3, media: 4 };

function eventPriority(event) {
  const rankOrder = { S: 0, A: 1, B: 2, C: 3, D: 4 };
  const letter = String(event.importance || "Z").charAt(0);
  return (rankOrder[letter] ?? 9) * 10 + (MEDIUM_PRIORITY[mediumOf(event)] ?? 9);
}

// 「お金・株価に直結する材料か」: 調達・評価額・業績・投資実行・ポートフォリオの価値上昇など、
// 株価の上下を連想できる語を含むもの。公式開示でもルーティン提出（N-PORT等）はここで負ける。
const MONEY_TERMS = [
  "調達", "出資", "投資", "買収", "評価額", "増資", "決算", "業績", "上方修正", "配当",
  "自社株", "保有", "取得", "上場", "評価益", "私募", "引受", "株式", "監理", "解除",
  "億", "兆", "ドル", "万株", "取引開始", "nav", "ipo", "valuation", "funding", "raise", "raised",
  "acquisition", "invest", "earnings", "treasury", "holdings", "billion", "trillion", "million",
  "lists on", "listing", "debut", "launches trading",
];

// ルーティン提出書類（訂正・持分報告・保管証明・目論見書補足等）は強さ判定で大きく降格。
// 上場初日などに束で出るが、株価を動かす「材料」の主役にはならない。
const ROUTINE_FORM_RE = /^(N-2\/A|N-PORT|N-CSRS?|40-17F2|POS EX|EFFECT|CERT|FWP|424B\d*|497(AD|K)?|3|4|144|SC 13[DG]|8-A12B(\/A)?|D)$/i;

function isRoutineFiling(event) {
  const code = String(event.title || "").split(":")[0].trim();
  return ROUTINE_FORM_RE.test(code);
}

function isMoneyMaterial(event) {
  const text = `${displayTitle(event)} ${event.summary || ""} ${event.why || ""}`.toLowerCase();
  return MONEY_TERMS.some((term) => text.includes(term));
}

// 同日代表: お金・株価直結の材料 > それ以外。その中では公式性の高い順。
function repScore(event) {
  return (isMoneyMaterial(event) ? 100 : 0) - (isRoutineFiling(event) ? 150 : 0) - eventPriority(event);
}

function sortByStrength(eventsOfDay) {
  return eventsOfDay.slice().sort((a, b) => repScore(b) - repScore(a));
}

function pickRepresentative(eventsOfDay) {
  return sortByStrength(eventsOfDay)[0];
}

// 公式（A）が同日にある場合、その日のメディア記事は「重複報道」としてランキングから除外
function isRedundantCoverage(event, pool) {
  if (mediumOf(event) !== "media") return false;
  return pool.some(
    (other) =>
      other !== event &&
      other.ticker === event.ticker &&
      String(other.eventDate) === String(event.eventDate) &&
      /^[SA]/.test(String(other.importance || ""))
  );
}

// 媒体の自動判定: SEC / IR / 公式X / 本人X / 公式サイト / Podcast / メディア
function mediumOf(event) {
  const type = String(event.type || "");
  const source = String(event.source || "");
  const role = String(event.catalystRole || "");
  const url = String(event.url || "").toLowerCase();
  // 公式IR系（一次情報）
  if (url.includes("sec.gov") || type.includes("SEC")) return "sec";
  if (type.includes("日本IR") || url.includes("tdnet") || source.includes("IR/開示")) return "ir";
  if (/globenewswire|businesswire|prnewswire/.test(url)) return "wire";
  if (type.includes("公式X")) return "officialX";
  // Founder/関係者（本人・経営陣の発信）
  if (type.includes("関係者X")) return "insiderX";
  // 独立カテゴリ: 投資家シグナル / KOL / Podcast（公式IR以外だが株価に効く発信）
  if (/投資家/.test(type) || role.includes("投資家反応")) return "investor";
  if (/youtube|podcast|ポッドキャスト/i.test(type + " " + url)) return "podcast";
  if (/grok|x_search/i.test(source) || type.includes("KOL")) return "kol";
  if (source.includes("公式サイト") || type.includes("公式")) return "officialSite";
  return "media";
}

// 発表タイミング（寄り前/場中/引け後）をイベントのテキストから判定。
// 構造化フィールドが無いため要約・メモの日本語/英語マーカーで拾う。
function eventTiming(event) {
  const blob = [event.note, event.summary, event.summaryJa, event.summaryEn, event.memo]
    .filter(Boolean)
    .join(" ");
  if (/引け後|after.?hours|post.?close|after.?the.?close/i.test(blob)) return "afterClose";
  if (/寄り前|pre.?market|pre.?open|before.?the.?open/i.test(blob)) return "preOpen";
  if (/場中|market.?hours|intraday|during.?(the.)?session/i.test(blob)) return "intraday";
  return null;
}

// 引け後発表か（＝反応起点が翌営業日にずれる）。日付差でなくタイミングで判定する。
// 日付差(priceDate>eventDate)は非取引日整列やデータ範囲外でも起きるため使わない。
function isReactionShifted(event) {
  return eventTiming(event) === "afterClose";
}

function timingBadge(event) {
  const tim = eventTiming(event);
  if (!tim) return "";
  const labels = { preOpen: "timingPreOpen", intraday: "timingIntraday", afterClose: "timingAfterClose" };
  return `<span class="tag ghost timingBadge t-${tim}">${escapeHtml(t(labels[tim]))}</span>`;
}

function mediumBadge(event) {
  const key = mediumOf(event);
  const labels = {
    sec: "medSec",
    ir: "medIr",
    wire: "medWire",
    officialX: "medOfficialX",
    insiderX: "medInsiderX",
    investor: "medInvestor",
    kol: "medKol",
    officialSite: "medOfficialSite",
    podcast: "medPodcast",
    media: "medMedia",
  };
  return `<span class="tag medium m-${key}">${escapeHtml(t(labels[key]))}</span>`;
}

const THEME_KEY = "irt-theme";

const THEME_CYCLE = ["dark", "light"];
const THEME_ICON = { dark: "☀", light: "☾" };

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.getElementById("themeToggle");
  if (button) button.textContent = THEME_ICON[theme] || "☀";
}

function initTheme() {
  const fallback = "dark";
  let saved = fallback;
  try {
    saved = localStorage.getItem(THEME_KEY) || fallback;
  } catch (error) {
    /* localStorage unavailable */
  }
  if (!THEME_CYCLE.includes(saved)) saved = fallback;
  applyTheme(saved);
  const button = document.getElementById("themeToggle");
  if (button) {
    button.onclick = () => {
      const cur = document.documentElement.dataset.theme;
      const next = THEME_CYCLE[(THEME_CYCLE.indexOf(cur) + 1) % THEME_CYCLE.length];
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* localStorage unavailable */
      }
    };
  }
}

const yen = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 1 });
const intFmt = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 });

let state = {
  data: null,
  portfolioPct: null,
  ticker: "BOT",
  filter: "all",
  range: "all",
  paneTab: "news",
  horizon: "day5",
  lang: "en",
};

// ランキング掲載の足切り: 出来高倍率は20日平均比2倍以上のみ
const RANKING_VOL_MIN = 2.0;

function valueClass(value) {
  if (value > 0) return "pos";
  if (value < 0) return "neg";
  return "muted";
}

function fmtPct(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  const sign = value > 0 ? "+" : "";
  return `${sign}${yen.format(value)}%`;
}

function fmtNum(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return yen.format(value);
}

function fmtMultiple(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  // mNAVは常に小数第1位まで表示（4.0x のように .0 を省略しない）
  return `${Number(value).toFixed(1)}x`;
}

function currencySymbol(ccy) {
  if (ccy === "JPY") return "¥";
  if (ccy === "USD") return "$";
  return ccy ? `${ccy} ` : "";
}

// 株価など：通貨記号付き（例 $35.63 / ¥142）
function fmtPrice(value, ccy) {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return `${currencySymbol(ccy)}${yen.format(value)}`;
}

// 時価総額：latestMarketCapM（百万単位）を M/B 表記＋通貨で
function fmtMarketCapM(valueM, ccy) {
  if (valueM === null || valueM === undefined || Number.isNaN(valueM)) return "-";
  const sym = currencySymbol(ccy);
  if (Math.abs(valueM) >= 1000) return `${sym}${(valueM / 1000).toFixed(2)}B`;
  return `${sym}${yen.format(Math.round(valueM * 10) / 10)}M`;
}

// NAV保有額：総額はM/B表記、1株あたりはそのまま（単位混在に対応）
function fmtNavHolding(summary) {
  const v = summary.navValue;
  if (v === null || v === undefined || Number.isNaN(v)) return "-";
  const sym = currencySymbol(summary.navCurrency);
  if (summary.navUnit === "NAV/株") return `${sym}${yen.format(v)}/sh`;
  const abs = Math.abs(v);
  if (abs >= 1e9) return `${sym}${(v / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sym}${(v / 1e6).toFixed(1)}M`;
  return `${sym}${yen.format(v)}`;
}

function fmtInt(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return intFmt.format(value);
}

function shortText(text, length = 120) {
  if (!text) return "";
  return text.length > length ? `${text.slice(0, length)}...` : text;
}

function tagClass(importance = "") {
  if (importance.startsWith("S")) return "s";
  if (importance.startsWith("A")) return "a";
  if (importance.startsWith("B")) return "b";
  if (importance.startsWith("C")) return "c";
  if (importance.startsWith("D")) return "d";
  return "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const ALLOWED_EXTERNAL_DOMAINS = new Set([
  "sec.gov", "x.com", "twitter.com", "youtube.com", "youtu.be",
  "tdnet-pdf.kabutan.jp", "release.tdnet.info", "robostrategy.co",
  "fundrise.com", "destiny.xyz", "robinhood.com", "cdn.robinhood.com",
  "d10cq78zmnjvsx.cloudfront.net", "bitcoin.co.jp",
  "hotta-marusho.co.jp", "jpx.co.jp", "bloomberg.com", "reuters.com",
  "wsj.com", "ft.com", "cnbc.com", "marketwatch.com", "barrons.com",
  "forbes.com", "businessinsider.com", "axios.com", "techcrunch.com",
  "theinformation.com", "investing.com", "finance.yahoo.com", "coindesk.com",
  "cointelegraph.com", "theblock.co", "decrypt.co", "prnewswire.com",
  "businesswire.com", "globenewswire.com", "nikkei.com", "prtimes.jp",
  "coinpost.jp", "neweconomy.jp", "coindeskjapan.com", "audioboom.com",
  "kabushiki.jp", "kabutan.jp",
]);
const EXACT_EXTERNAL_DOMAINS = new Set([
  "cdn.robinhood.com", "d10cq78zmnjvsx.cloudfront.net",
]);

function safeExternalUrl(value) {
  try {
    const url = new URL(String(value || ""));
    if (url.protocol !== "https:" || url.username || url.password) return "";
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host.endsWith(".cdn.robinhood.com")) return "";
    const allowed = EXACT_EXTERNAL_DOMAINS.has(host) || [...ALLOWED_EXTERNAL_DOMAINS].some(
      (domain) => !EXACT_EXTERNAL_DOMAINS.has(domain) &&
        (host === domain || host.endsWith(`.${domain}`))
    );
    return allowed ? url.href : "";
  } catch (error) {
    return "";
  }
}

function sourceLink(value, label = "URL", className = "tag") {
  const url = safeExternalUrl(value);
  return url
    ? `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
    : `<span class="${className} ghost">${escapeHtml(label)}</span>`;
}

function sanitizeExternalLinks(value) {
  if (Array.isArray(value)) {
    value.forEach(sanitizeExternalLinks);
    return value;
  }
  if (!value || typeof value !== "object") return value;
  Object.entries(value).forEach(([key, item]) => {
    if (["url", "sourceUrl", "navSource"].includes(key)) value[key] = safeExternalUrl(item);
    else sanitizeExternalLinks(item);
  });
  return value;
}

async function loadData() {
  const response = await fetch("./data/dashboard_data.json", { cache: "no-store" });
  state.data = await response.json();
  sanitizeExternalLinks(state.data);
  try {
    state.portfolioPct = await (await fetch("./data/portfolio_pct.json", { cache: "no-store" })).json();
  } catch (e) {
    state.portfolioPct = null;
  }
  try {
    state.analyst = await (await fetch("./data/analyst_notes.json", { cache: "no-store" })).json();
  } catch (e) {
    state.analyst = null;
  }
  state.ticker = state.data.tickers[0];
  Object.values(state.data.tickerData).forEach((item) => {
    (item.events || []).forEach((event, idx) => {
      event._idx = idx;
    });
  });
  render();
}

const isMobileView = () => window.matchMedia("(max-width: 720px)").matches;

function setMobileView(view) {
  const grid = document.querySelector(".mainGrid");
  if (grid) grid.dataset.mview = view;
  document.querySelectorAll("#mobileTabs button").forEach((button) => {
    button.classList.toggle("active", button.dataset.mview === view);
  });
  if (view !== "chart") setPaneTab(view);
  window.scrollTo({ top: 0, behavior: "auto" });
}

function bindMobileTabs() {
  document.querySelectorAll("#mobileTabs button").forEach((button) => {
    button.onclick = () => setMobileView(button.dataset.mview);
  });
  const grid = document.querySelector(".mainGrid");
  setMobileView((grid && grid.dataset.mview) || "chart");
}

// スマホ: 銘柄ストリップ＋タブを「1つの固定ナビ群」にするため、
// タブの固定位置(top)を銘柄ストリップの実際の高さに合わせる。
function syncStickyOffsets() {
  const strip = document.querySelector(".tickerStrip");
  if (!strip) return;
  const h = isMobileView() ? strip.offsetHeight : 0;
  document.documentElement.style.setProperty("--sticky-ticker-h", h + "px");
}
window.addEventListener("resize", syncStickyOffsets);

function render() {
  renderHeader();
  renderTickerTabs();
  bindPaneTabs();
  bindMobileTabs();
  renderDefinitions();
  renderTicker();
  bindHorizonButtons();
  bindFilterButtons();
  updateRankingHeaders();
  syncStickyOffsets();
}

function renderHeader() {
  const generated = new Date(state.data.generatedAt);
  const locale = state.lang === "ja" ? "ja-JP" : "en-US";
  document.getElementById("generatedAt").textContent = `${t("dataUpdated")}: ${generated.toLocaleString(locale)}`;
  const th = state.data.thresholds;
  document.getElementById("thresholdText").textContent =
    state.lang === "ja"
      ? `その銘柄の通常ボラティリティを超える動きだけを検出: 価格が20日ボラの${th.priceSigmaMult}σ超（最低±${th.priceFloorPct}%）、出来高が20日平均の${th.volumeStrongMultiple}倍以上、価格${th.comboSigmaMult}σ超（最低±${th.comboFloorPct}%）かつ出来高${th.comboVolumeMultiple}倍以上、または窓開け±${th.gapFloorPct ?? 5}%以上かつ出来高前日比${th.gapVolumePrevMultiple ?? 3}倍以上。既知イベント照合は${th.eventWindow}。フラグは需給の初動のみ（直近${th.shodoWindowSessions ?? 5}営業日以内にフラグ済みなら継続日として付けない）。材料不明が残る＝調査未完のサイン。`
      : `Only moves beyond the stock's own volatility are flagged: price > ${th.priceSigmaMult}σ of 20-day volatility (≥${th.priceFloorPct}% floor), volume ≥ ${th.volumeStrongMultiple}× the 20-day average, price > ${th.comboSigmaMult}σ (≥${th.comboFloorPct}% floor) with volume ≥ ${th.comboVolumeMultiple}×, or an opening gap ≥${th.gapFloorPct ?? 5}% with volume ≥${th.gapVolumePrevMultiple ?? 3}× the prior day. Known events matched same day ±1 trading day. Flags mark the initial move only (no re-flag within ${th.shodoWindowSessions ?? 5} sessions). A surviving flag means the investigation is unfinished.`;
}

function renderTickerTabs() {
  const root = document.getElementById("tickerTabs");
  root.innerHTML = state.data.tickers
    .map((ticker) => {
      const item = state.data.tickerData[ticker];
      const s = item.summary;
      return `
        <button class="tickerButton ${ticker === state.ticker ? "active" : ""}" type="button" data-ticker="${ticker}">
          <span class="tickerBadge" style="background:${colors[ticker]}">${ticker}</span>
          <span class="tickerInfo">
            <strong>${escapeHtml(tickerLabel(item))}</strong>
            <span class="tickerPrice">${fmtNum(s.latestClose)} <b class="${valueClass(s.latestChangePct)}">${fmtPct(s.latestChangePct)}</b></span>
            <span class="tickerSub">${state.lang === "ja" ? `材料${s.eventCount}件・要因未特定${s.officialGapAlertCount}件` : `${s.eventCount} catalysts · ${s.officialGapAlertCount} unattributed`}</span>
          </span>
        </button>
      `;
    })
    .join("");
  root.querySelectorAll("[data-ticker]").forEach((el) => {
    el.addEventListener("click", () => {
      state.ticker = el.dataset.ticker;
      renderTicker();
      renderTickerTabs();
    });
  });
}

function renderTicker() {
  const item = state.data.tickerData[state.ticker];
  document.getElementById("activeTickerLabel").textContent = state.ticker;
  const nameEl = document.getElementById("activeTickerName");
  nameEl.textContent = tickerLabel(item);
  const pfBtn = document.getElementById("portfolioBtn");
  if (pfBtn) {
    pfBtn.textContent = t("portfolioBtn");
    pfBtn.onclick = () => openPortfolioModal(state.ticker);
  }
  const exchange = (item.profile || {}).exchange;
  document.getElementById("activeExchange").textContent = exchange ? exchange[state.lang] || exchange.en : "";
  document.getElementById("profileHint").textContent = "";
  const navDate = item.summary.navAsOf || "";
  const navLabel = navDate
    ? (state.lang === "ja" ? `${t("heroNav")} ${navDate}（基準日）` : `${t("heroNav")} (as of ${navDate})`)
    : t("heroNav");
  document.getElementById("heroStats").innerHTML = `
    <div class="heroStat"><span>${escapeHtml(t("heroClose"))}</span><strong>${fmtPrice(item.summary.latestClose, item.summary.marketCapCurrency)}</strong></div>
    <div class="heroStat"><span>${escapeHtml(t("heroChange"))}</span><strong class="${valueClass(item.summary.latestChangePct)}">${fmtPct(item.summary.latestChangePct)}</strong></div>
    <div class="heroStat"><span>${escapeHtml(t("heroMarketCap"))}</span><strong>${fmtMarketCapM(item.summary.latestMarketCapM, item.summary.marketCapCurrency)}</strong></div>
    <div class="heroStat"><span>${escapeHtml(navLabel)}</span><strong>${fmtNavHolding(item.summary)}</strong></div>
    <div class="heroStat"><span>${escapeHtml(t("heroMnav"))}</span><strong>${fmtMultiple(item.summary.latestMnav)}</strong></div>
  `;
  renderChart(item);
  renderTimeline(item);
  renderAlerts(item.officialGapAlerts || []);
  renderTickerRankings(item);
  renderAnalyst();
}

function renderAnalyst() {
  const root = document.getElementById("analystPanel");
  if (!root) return;
  const notes = state.analyst && state.analyst[state.ticker];
  const meta = (state.analyst && state.analyst._meta) || {};
  if (!notes || !(notes.entries || []).length) {
    root.innerHTML = "";
    return;
  }
  const lang = state.lang;
  const pick = (obj) => (obj ? obj[lang] || obj.en || obj.ja || "" : "");
  const entries = notes.entries
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .map(
      (n) => `
      <article class="analystEntry">
        <div class="analystEntryHead">
          <span class="tag ghost">${escapeHtml(n.range || n.date)}</span>
          <h4>${escapeHtml(pick(n.title))}</h4>
        </div>
        <p>${escapeHtml(pick(n.body))}</p>
        ${(n.refs || []).length ? `
        <div class="analystRefs">
          <span class="analystRefsLabel">${state.lang === "ja" ? "チャートで見る:" : "View on chart:"}</span>
          ${(n.refs || [])
            .map((r) => `<button class="analystRefChip" type="button" data-date="${escapeHtml(r.date)}">▲ ${escapeHtml(r.date.slice(5))}</button>`)
            .join("")}
        </div>` : ""}
      </article>
    `
    )
    .join("");
  root.innerHTML = `
    <div class="analystHead">
      <h3>${escapeHtml(t("analystTitle"))} · ${escapeHtml(state.ticker)}</h3>
      <span class="analystSub">${escapeHtml(t("analystSub"))}</span>
    </div>
    ${entries}
    <p class="analystDisclaimer">${escapeHtml(pick(meta.disclaimer))}</p>
  `;
  root.querySelectorAll(".analystRefChip").forEach((el) => {
    el.addEventListener("click", () => {
      const date = el.dataset.date;
      const item = state.data.tickerData[state.ticker];
      // その日のイベント（代表優先）を探してチャートに表示
      const ev = item.events.find((e) => String(e.eventDate || "").slice(0, 10) === date);
      if (ev) showEventOnChart(state.ticker, ev.url || "", ev.eventDate || "");
    });
  });
}

function setPaneTab(tab) {
  state.paneTab = tab;
  document.querySelectorAll("#newsTabs button").forEach((button) => {
    button.classList.toggle("active", button.dataset.pane === tab);
  });
  document.querySelectorAll(".newsPane .paneSection").forEach((el) => {
    el.classList.toggle("active", el.id === `pane-${tab}`);
  });
  const pane = document.querySelector(".newsPane");
  if (pane) pane.scrollTop = 0;
}

function bindPaneTabs() {
  document.querySelectorAll("#newsTabs button").forEach((button) => {
    button.onclick = () => setPaneTab(button.dataset.pane);
  });
  setPaneTab(state.paneTab);
}

let popoverPinned = false;
let popoverShowTimer = null;
let popoverHideTimer = null;
let popoverEventIdx = null;

function adaptivePopoverWidth(pop, text, wrap) {
  // タイトル長に応じて幅を可変に（短文はコンパクト、長文は横に広げて行数を抑える）
  const len = String(text || "").length;
  const width = len > 56 ? 360 : len > 34 ? 310 : 236;
  pop.style.width = `${Math.min(width, wrap.clientWidth - 16)}px`;
}

function hideEventPopover(force = false) {
  if (popoverPinned && !force) return;
  const pop = document.getElementById("chartPopover");
  if (pop) pop.hidden = true;
  popoverPinned = false;
  popoverEventIdx = null;
  document.querySelectorAll("#priceChart .evGroup.pinned").forEach((g) => g.classList.remove("pinned"));
}

function scheduleHidePopover() {
  clearTimeout(popoverHideTimer);
  popoverHideTimer = setTimeout(() => hideEventPopover(false), 200);
}

function showPricePopover(p, prevClose, anchorEl) {
  const pop = document.getElementById("chartPopover");
  if (!p || !pop) return;
  clearTimeout(popoverHideTimer);
  if (popoverPinned) return;
  const key = `price:${p.date}`;
  if (popoverEventIdx === key && !pop.hidden) return;
  popoverEventIdx = key;
  const chg = prevClose ? ((p.close - prevClose) / prevClose) * 100 : null;
  pop.className = "chartPopover";
  pop.style.width = "";
  pop.innerHTML = `
    <div class="popHead">
      <span class="popDate">${escapeHtml(p.date)}</span>
      <button class="popClose" type="button" aria-label="close">&times;</button>
    </div>
    <div class="popTitle">C ${fmtPrice(p.close, p.marketCapCurrency)} <b class="${valueClass(chg)}">${fmtPct(chg)}</b></div>
    <div class="popMini">
      <span>O <b>${fmtPrice(p.open, p.marketCapCurrency)}</b></span>
      <span>H <b>${fmtPrice(p.high, p.marketCapCurrency)}</b></span>
      <span>L <b>${fmtPrice(p.low, p.marketCapCurrency)}</b></span>
    </div>
    <div class="popMini"><span>${escapeHtml(t("volume"))} <b>${fmtInt(p.volume)}</b></span></div>
    <div class="popMini popKeyStats">
      <span>${escapeHtml(t("heroMarketCap"))} <b class="popMcap">${fmtMarketCapM(p.marketCapM, p.marketCapCurrency)}</b></span>
      <span>mNAV <b class="popMnav">${fmtMultiple(p.mnav)}</b></span>
    </div>
  `;
  const wrap = pop.parentElement;
  const wrapRect = wrap.getBoundingClientRect();
  const markRect = anchorEl.getBoundingClientRect();
  pop.hidden = false;
  const popW = pop.offsetWidth;
  let left = markRect.left - wrapRect.left + markRect.width / 2 - popW / 2;
  left = Math.max(8, Math.min(left, wrap.clientWidth - popW - 8));
  let top = markRect.top - wrapRect.top - pop.offsetHeight - 10;
  if (top < 4) top = markRect.top - wrapRect.top + markRect.height + 12;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
  pop.querySelector(".popClose").onclick = () => hideEventPopover(true);
  pop.onmouseenter = () => clearTimeout(popoverHideTimer);
  pop.onmouseleave = scheduleHidePopover;
}

function showAlertPopover(date, group, pinned = false) {
  const item = state.data.tickerData[state.ticker];
  const alert = (item.officialGapAlerts || []).find((a) => a.date === date);
  const pop = document.getElementById("chartPopover");
  if (!alert || !pop) return;
  clearTimeout(popoverHideTimer);
  document.querySelectorAll("#priceChart .evGroup.pinned").forEach((g) => g.classList.remove("pinned"));
  if (pinned) popoverPinned = true;
  const key = `alert:${date}`;
  if (popoverEventIdx === key && !pop.hidden) return;
  popoverEventIdx = key;
  pop.className = "chartPopover d";
  pop.style.width = "";
  pop.innerHTML = `
    <div class="popHead">
      <span class="popDate">${escapeHtml(alert.date)}</span>
      <span class="tag d">${escapeHtml(tx(alert.status))}</span>
      <button class="popClose" type="button" aria-label="close">&times;</button>
    </div>
    <div class="popTitle"><b class="${valueClass(alert.changePct)}">${fmtPct(alert.changePct)}</b> / ${escapeHtml(t("volMult"))} ${fmtNum(alert.volumeMultiple)}x</div>
    <div class="popMini"><span>${escapeHtml(txParts(alert.reason))}</span></div>
  `;
  const wrap = pop.parentElement;
  const wrapRect = wrap.getBoundingClientRect();
  const markRect = group.querySelector(".alBadge").getBoundingClientRect();
  pop.hidden = false;
  const popW = pop.offsetWidth;
  let left = markRect.left - wrapRect.left + markRect.width / 2 - popW / 2;
  left = Math.max(8, Math.min(left, wrap.clientWidth - popW - 8));
  const top = markRect.top - wrapRect.top + markRect.height + 10;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
  pop.querySelector(".popClose").onclick = () => hideEventPopover(true);
  pop.onmouseenter = () => clearTimeout(popoverHideTimer);
  pop.onmouseleave = scheduleHidePopover;
}

function showEventPopover(eventIdx, group, pinned = false) {
  const item = state.data.tickerData[state.ticker];
  const event = item.events[eventIdx];
  const pop = document.getElementById("chartPopover");
  if (!event || !pop) return;
  clearTimeout(popoverHideTimer);
  document.querySelectorAll("#priceChart .evGroup.pinned").forEach((g) => g.classList.remove("pinned"));
  if (pinned) {
    popoverPinned = true;
    group.classList.add("pinned");
    syncCard(eventIdx, true);
  }
  if (popoverEventIdx === eventIdx && !pop.hidden) return;
  popoverEventIdx = eventIdx;
  const cls = tagClass(event.importance) || "d";
  pop.className = `chartPopover ${cls}`;
  const rankLetter = String(event.importance || "?").trim().charAt(0);
  // 同日の材料一覧（強い順・代表含む）。2件以上なら全件を対等なタイルで並べる。
  const dayIds = String(group.dataset.dayEvents || String(eventIdx))
    .split(",")
    .map(Number)
    .filter((n) => !Number.isNaN(n) && item.events[n]);
  if (dayIds.length > 1) {
    // 複数材料の日: 左から強い順のタイルグリッド。件数に応じて1〜3列に最適化。
    const cols = dayIds.length >= 7 ? 3 : dayIds.length >= 3 ? 2 : dayIds.length;
    const label = state.lang === "ja" ? `この日の材料 ${dayIds.length}件（左から強い順）` : `${dayIds.length} catalysts this day (strongest first)`;
    const cells = dayIds
      .map((idx2, i) => {
        const ev = item.events[idx2];
        const c2 = tagClass(ev.importance) || "d";
        return `
          <button class="popEvCard ${c2} ${i === 0 ? "strongest" : ""} ${idx2 === eventIdx ? "targeted" : ""}" type="button" data-idx="${idx2}">
            <span class="popEvHead">
              <span class="tag ${c2}">${escapeHtml(String(ev.importance || "?").trim().charAt(0))}</span>
              ${mediumBadge(ev)}
              <span class="popEvDate">${escapeHtml(ev.eventDate || "")}</span>
            </span>
            <span class="popEvTitle2">${escapeHtml(shortText(displayTitle(ev), 46))}</span>
            <span class="popEvMini">
              <span>${escapeHtml(t("day0"))} <b class="${valueClass(ev.day0Return)}">${fmtPct(ev.day0Return)}</b></span>
              <span>${escapeHtml(t("day5"))} <b class="${valueClass(ev.day5Return)}">${fmtPct(ev.day5Return)}</b></span>
            </span>
          </button>
        `;
      })
      .join("");
    pop.innerHTML = `
      <div class="popHead">
        <span class="popDate">${escapeHtml(event.eventDate || "-")}</span>
        <span class="popMoreLabel">${escapeHtml(label)}</span>
        <button class="popClose" type="button" aria-label="close">&times;</button>
      </div>
      <div class="popEvGrid" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">${cells}</div>
    `;
  } else {
    pop.innerHTML = `
    <div class="popHead">
      <span class="popDate">${escapeHtml(event.eventDate || "-")}</span>
      <span class="tag ${cls}">${escapeHtml(rankLetter)}</span>
      ${mediumBadge(event)}
      <button class="popClose" type="button" aria-label="close">&times;</button>
    </div>
    <div class="popTitle">${escapeHtml(shortText(displayTitle(event), 64))}</div>
    <div class="popMini">
      <span>${escapeHtml(t("day0"))} <b class="${valueClass(event.day0Return)}">${fmtPct(event.day0Return)}</b></span>
      <span>${escapeHtml(t("day5"))} <b class="${valueClass(event.day5Return)}">${fmtPct(event.day5Return)}</b></span>
      ${relevanceChip(event)}
    </div>
    <div class="popActions">
      <button class="popDetail" type="button">${escapeHtml(t("viewDetails"))}</button>
      ${sourceLink(event.url, "URL ↗", "popLink")}
    </div>
  `;
  }
  const wrap = pop.parentElement;
  if (dayIds.length >= 7) {
    pop.style.width = `${Math.min(640, wrap.clientWidth - 16)}px`;
  } else if (dayIds.length >= 3) {
    pop.style.width = `${Math.min(480, wrap.clientWidth - 16)}px`;
  } else if (dayIds.length === 2) {
    pop.style.width = `${Math.min(460, wrap.clientWidth - 16)}px`;
  } else {
    adaptivePopoverWidth(pop, displayTitle(event), wrap);
  }
  const wrapRect = wrap.getBoundingClientRect();
  const markRect = group.querySelector(".evMark").getBoundingClientRect();
  pop.hidden = false;
  const popW = pop.offsetWidth;
  const popH = pop.offsetHeight;
  let left = markRect.left - wrapRect.left + markRect.width / 2 - popW / 2;
  left = Math.max(8, Math.min(left, wrap.clientWidth - popW - 8));
  let top = markRect.top - wrapRect.top - popH - 10;
  if (top < 4) top = markRect.top - wrapRect.top + markRect.height + 12;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
  pop.querySelector(".popClose").onclick = () => hideEventPopover(true);
  const detailBtn = pop.querySelector(".popDetail");
  if (detailBtn) {
    detailBtn.onclick = () => {
      hideEventPopover(true);
      openEventModal(state.ticker, eventIdx);
    };
  }
  pop.querySelectorAll(".popEvCard").forEach((el) => {
    el.onclick = () => {
      hideEventPopover(true);
      openEventModal(state.ticker, Number(el.dataset.idx));
    };
  });
  pop.onmouseenter = () => clearTimeout(popoverHideTimer);
  pop.onmouseleave = scheduleHidePopover;
}

document.addEventListener("click", (e) => {
  const pop = document.getElementById("chartPopover");
  if (!pop || pop.hidden) return;
  if (
    pop.contains(e.target) ||
    e.target.closest(".evGroup") ||
    e.target.closest(".alGroup") ||
    e.target.closest(".rankingItem") ||
    e.target.closest(".eventItem") ||
    e.target.closest(".analystRefChip") ||
    e.target.closest(".eventModal")
  ) {
    return;
  }
  hideEventPopover(true);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideEventPopover(true);
    hideEventModal();
  }
});

function focusEvent(eventIdx) {
  const item = state.data.tickerData[state.ticker];
  const event = item.events[eventIdx];
  if (!event) return;
  if (state.paneTab !== "news") setPaneTab("news");
  if (state.filter !== "all" && !String(event.importance).startsWith(state.filter)) {
    state.filter = "all";
    renderTimeline(item);
  }
  const card = document.querySelector(`#timeline [data-event-idx="${eventIdx}"]`);
  if (card) {
    if (isTwoPane()) {
      scrollCardIntoPane(card);
    } else {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    card.classList.add("flash");
    setTimeout(() => card.classList.remove("flash"), 2200);
  }
}

function hideEventModal() {
  const modal = document.getElementById("eventModal");
  if (modal) modal.hidden = true;
  const pf = document.getElementById("portfolioModal");
  if (pf) pf.hidden = true;
}

function currentPortfolioSnapshot(ticker) {
  const snapshot = state.portfolioPct && state.portfolioPct[ticker];
  if (!snapshot || !Array.isArray(snapshot.holdings) || !snapshot.holdings.length) {
    return { snapshot: null, stale: false };
  }
  // An official treasury balance remains valid until a newer disclosure
  // supersedes it. The separately displayed price timestamp conveys freshness.
  if (snapshot.portfolioType === "digital_asset_treasury") {
    return { snapshot, stale: false };
  }
  const asOfTime = Date.parse(`${snapshot.asOf || ""}T00:00:00Z`);
  if (!Number.isFinite(asOfTime)) return { snapshot: null, stale: true };
  const ageDays = Math.floor((Date.now() - asOfTime) / 86400000);
  // N-CSRS is a semiannual filing; NPORT-P snapshots are expected more often.
  const maxAgeDays = snapshot.sourceForm === "N-CSRS" ? 400 : 240;
  return ageDays <= maxAgeDays ? { snapshot, stale: false } : { snapshot: null, stale: true };
}

function fmtPortfolioPct(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number.toFixed(2)}%` : "-";
}

function fmtUsdMillions(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "-";
  const millions = number / 1_000_000;
  const locale = state.lang === "ja" ? "ja-JP" : "en-US";
  return millions.toLocaleString(locale, {
    minimumFractionDigits: Math.abs(millions) < 10 ? 2 : 1,
    maximumFractionDigits: 2,
  });
}

function fmtAssetQuantity(value, symbol) {
  if (value === null || value === undefined || value === "") return "-";
  const number = Number(value);
  if (!Number.isFinite(number)) return "-";
  const locale = state.lang === "ja" ? "ja-JP" : "en-US";
  return `${number.toLocaleString(locale, { maximumFractionDigits: 8 })} ${symbol || ""}`.trim();
}

function fmtJpy(value, compact = false) {
  if (value === null || value === undefined || value === "") return "-";
  const number = Number(value);
  if (!Number.isFinite(number)) return "-";
  const locale = state.lang === "ja" ? "ja-JP" : "en-US";
  if (compact && Math.abs(number) >= 100_000_000) {
    if (state.lang === "ja") {
      return `${(number / 100_000_000).toLocaleString(locale, { maximumFractionDigits: 1 })}億円`;
    }
    return `¥${(number / 1_000_000_000).toLocaleString(locale, { maximumFractionDigits: 1 })}B`;
  }
  return `¥${Math.round(number).toLocaleString(locale)}`;
}

function fmtTreasuryPnl(value, pct) {
  if (value === null || value === undefined || value === "") return "-";
  const number = Number(value);
  const percentage = Number(pct);
  if (!Number.isFinite(number)) return "-";
  const sign = number > 0 ? "+" : "";
  const pctText = Number.isFinite(percentage) ? ` (${sign}${percentage.toFixed(1)}%)` : "";
  return `${sign}${fmtJpy(number, true)}${pctText}`;
}

function safePortfolioSourceUrl(value) {
  try {
    const url = new URL(String(value || ""));
    if (url.protocol !== "https:") return "";
    const allowed = ["www.sec.gov", "sec.gov", "tdnet-pdf.kabutan.jp", "metaplanet.jp", "www.metaplanet.jp"];
    return allowed.includes(url.hostname) ? url.href : "";
  } catch (error) {
    return "";
  }
}

function portfolioTable(snapshot, kind, label) {
  const holdings = snapshot.holdings
    .filter((holding) => holding.kind === kind)
    .slice()
    .sort((a, b) => Math.abs(Number(b.pct) || 0) - Math.abs(Number(a.pct) || 0));
  if (!holdings.length) return "";
  return `
    <section class="pfSection">
      <h4 class="pfSectionTitle">${escapeHtml(label)} <span>${holdings.length}</span></h4>
      <div class="pfTableWrap">
        <table class="pfTable">
          <thead><tr>
            <th class="pfRank">${escapeHtml(t("portfolioRank"))}</th>
            <th>${escapeHtml(t("portfolioHolding"))}</th>
            <th class="pfNum">${escapeHtml(t("portfolioWeight"))}</th>
            <th class="pfNum">${escapeHtml(t("portfolioValue"))}</th>
          </tr></thead>
          <tbody>
            ${holdings.map((holding, index) => {
              const disclosedName = String(holding.name || "");
              const shownName = String(holding.displayName || disclosedName);
              return `<tr>
                <td class="pfRank">${index + 1}</td>
                <td class="pfName"><strong>${escapeHtml(shownName)}</strong>${
                  shownName !== disclosedName
                    ? `<small>${escapeHtml(t("portfolioDisclosureName"))}: ${escapeHtml(disclosedName)}</small>`
                    : ""
                }</td>
                <td class="pfNum pfPct">${escapeHtml(fmtPortfolioPct(holding.pct))}</td>
                <td class="pfNum">${escapeHtml(fmtUsdMillions(holding.valUSD))}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </section>`;
}

function digitalAssetTable(snapshot) {
  const holdings = snapshot.holdings.filter((holding) => holding.kind === "digital_asset");
  if (!holdings.length) return "";
  return `
    <section class="pfSection">
      <h4 class="pfSectionTitle">${escapeHtml(t("treasuryHoldingsLabel"))} <span>${holdings.length}</span></h4>
      <div class="pfTableWrap">
        <table class="pfTable pfTreasuryTable">
          <thead><tr>
            <th>${escapeHtml(t("portfolioHolding"))}</th>
            <th class="pfNum">${escapeHtml(t("treasuryQuantity"))}</th>
            <th class="pfNum">${escapeHtml(t("treasuryPrice"))}</th>
            <th class="pfNum">${escapeHtml(t("treasuryMarketValue"))}</th>
            <th class="pfNum">${escapeHtml(t("treasuryCostBasis"))}</th>
            <th class="pfNum">${escapeHtml(t("treasuryUnrealized"))}</th>
          </tr></thead>
          <tbody>
            ${holdings.map((holding) => {
              const pnl = holding.unrealizedPnlJPY === null || holding.unrealizedPnlJPY === undefined
                ? NaN
                : Number(holding.unrealizedPnlJPY);
              const pnlClass = Number.isFinite(pnl) ? (pnl >= 0 ? "pfPositive" : "pfNegative") : "";
              return `<tr>
                <td class="pfName"><strong>${escapeHtml(holding.displayName || holding.assetSymbol || holding.name || "-")}</strong></td>
                <td class="pfNum pfPct">${escapeHtml(fmtAssetQuantity(holding.quantity, holding.assetSymbol))}</td>
                <td class="pfNum">${escapeHtml(fmtJpy(holding.priceJPY))}</td>
                <td class="pfNum">${escapeHtml(fmtJpy(holding.marketValueJPY, true))}</td>
                <td class="pfNum">${escapeHtml(fmtJpy(holding.costBasis, true))}</td>
                <td class="pfNum ${pnlClass}">${escapeHtml(fmtTreasuryPnl(holding.unrealizedPnlJPY, holding.unrealizedPnlPct))}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </section>`;
}

function openPortfolioModal(ticker) {
  const item = state.data.tickerData[ticker];
  const modal = document.getElementById("portfolioModal");
  if (!item || !modal) return;
  const profile = item.profile || {};
  const lang = state.lang;
  const pick = (obj) => (obj ? obj[lang] || obj.en || "" : "");
  const companies = profile.portfolio || [];
  const portfolioState = currentPortfolioSnapshot(ticker);
  const snapshot = portfolioState.snapshot;
  const isTreasury = snapshot && snapshot.portfolioType === "digital_asset_treasury";
  const card = modal.querySelector(".modalCard");
  card.className = "modalCard portfolioModalCard";
  card.innerHTML = `
    <div class="popHead">
      <span class="popDate">${escapeHtml(ticker)} · ${escapeHtml(pick(profile.exchange))}</span>
      <button class="popClose" type="button" aria-label="close">&times;</button>
    </div>
    <h3 class="modalTitle">${escapeHtml(tickerLabel(item))}</h3>
    <span class="modalLabel">${escapeHtml(t("strategyLabel"))}</span>
    <p class="modalSummary">${escapeHtml(pick(profile.strategy))}</p>
    <span class="modalLabel">${escapeHtml(t(isTreasury ? "treasuryHoldingsLabel" : "portfolioLabel"))}</span>
    ${snapshot
      ? `${isTreasury ? digitalAssetTable(snapshot) : portfolioTable(snapshot, "investment", t("portfolioInvestment"))}
         ${isTreasury ? "" : portfolioTable(snapshot, "cash", t("portfolioCash"))}
         <div class="pfMeta">
           <span>${escapeHtml(t("portfolioAsOf"))}: <b>${escapeHtml(snapshot.asOf || "-")}</b></span>
           <span>${escapeHtml(t("portfolioFiledAt"))}: <b>${escapeHtml(snapshot.filedAt || "-")}</b></span>
           ${isTreasury && snapshot.holdings[0] && snapshot.holdings[0].priceObservedAt
             ? `<span>${escapeHtml(t("treasuryPriceAt"))}: <b>${escapeHtml(String(snapshot.holdings[0].priceObservedAt).replace("T", " ").replace("+00:00", " UTC"))}</b></span>`
             : `<span>Form ${escapeHtml(snapshot.sourceForm || "-")}</span>`}
         </div>
         <p class="pfNote">${escapeHtml(isTreasury ? t("treasuryNote") : (snapshot.sourceForm === "N-CSRS" ? t("portfolioSemiannualNote") : t("portfolioNportNote")))}</p>
         ${safePortfolioSourceUrl(snapshot.sourceUrl)
           ? `<a class="pfSourceLink" href="${escapeHtml(safePortfolioSourceUrl(snapshot.sourceUrl))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(isTreasury ? "treasurySource" : "portfolioSource"))}</a>`
           : ""}`
      : `${companies.length
          ? `<div class="pfGrid">${companies.map((c) => `<span class="pfChip">${escapeHtml(c)}</span>`).join("")}</div>`
          : `<p class="modalSummary">${escapeHtml(t("noPortfolio"))}</p>`}
         ${!["8105", "3350"].includes(ticker) || portfolioState.stale ? `<p class="pfNote pfFallback">${escapeHtml(t("portfolioFallback"))}</p>` : ""}
         <p class="pfSource">${escapeHtml(pick(profile.portfolioSource))}</p>`}
  `;
  modal.hidden = false;
  card.querySelector(".popClose").onclick = hideEventModal;
  modal.onclick = (e) => {
    if (e.target === modal) hideEventModal();
  };
}

function openEventModal(ticker, eventIdx) {
  const item = state.data.tickerData[ticker];
  const event = item && item.events[eventIdx];
  const modal = document.getElementById("eventModal");
  if (!event || !modal) return;
  const cls = tagClass(event.importance) || "d";
  const card = modal.querySelector(".modalCard");
  card.className = `modalCard ${cls}`;
  const reactions = [
    ["day0", event.day0Return],
    ["day1", event.day1Return],
    ["day3", event.day3Return],
    ["day5", event.day5Return],
    ["day10", event.day10Return],
  ];
  card.innerHTML = `
    <div class="popHead">
      <span class="popDate">${escapeHtml(event.eventDate || "-")} / ${escapeHtml(ticker)}</span>
      <span class="tag ${cls}">${escapeHtml(tx(event.importance))}</span>
      ${mediumBadge(event)}
      ${timingBadge(event)}
      <button class="popClose" type="button" aria-label="close">&times;</button>
    </div>
    <h3 class="modalTitle">${escapeHtml(displayTitle(event))}</h3>
    <p class="modalSummary">${escapeHtml(displaySummary(event) || "")}</p>
    ${event.why ? `
      <div class="modalWhy">
        <span class="modalLabel">${escapeHtml(t("whyMatters"))}</span>
        <p>${escapeHtml(displayWhy(event))}</p>
      </div>` : ""}
    <span class="modalLabel">${escapeHtml(t("priceReaction"))}</span>
    <p class="reactionStartLine">${escapeHtml(t("reactionStart"))}: ${escapeHtml(event.priceDate || event.eventDate || "-")}${
      isReactionShifted(event) ? ` <span class="shiftNote">· ${escapeHtml(t("reactionShiftNote"))}</span>` : ""
    }</p>
    <div class="reactGrid">
      ${reactions
        .map(([key, value]) => `<span>${escapeHtml(t(key))}<b class="${valueClass(value)}">${fmtPct(value)}</b></span>`)
        .join("")}
      <span>${escapeHtml(t("volMult"))}<b>${fmtNum(event.volumeMultiple)}x</b></span>
    </div>
    ${(() => {
      const rel = computeRelevance(event);
      if (rel.score === null) return "";
      const label = t(rel.level === "high" ? "relHigh" : rel.level === "mid" ? "relMid" : "relLow");
      const notes = [];
      if (rel.expectedNegative) notes.push(t("relNegLens"));
      if (rel.directionMatch === true) notes.push(t("relDirMatch"));
      if (rel.directionMatch === false) notes.push(t("relDirMismatch"));
      if (rel.echo) notes.push("⟳ " + t("relEcho"));
      return `
      <div class="relRow">
        <span class="modalLabel">${escapeHtml(t("relevance"))}</span>
        <span class="relBadge rel-${rel.level}">${escapeHtml(label)} · ${rel.score}/100</span>
        ${notes.length ? `<span class="relNote">${escapeHtml(notes.join(" / "))}</span>` : ""}
      </div>`;
    })()}
    <div class="tagRow modalMeta">
      <span class="tag ghost">${escapeHtml(tx(event.source) || t("noSource"))}</span>
      <span class="tag ghost">${escapeHtml(tx(event.proof) || t("noProof"))}</span>
      <span class="tag ghost">${escapeHtml(tx(event.status) || "")}</span>
    </div>
    <div class="popActions">
      ${sourceLink(event.url, t("openSource"), "popDetail asLink")}
      <button class="popLink modalChartBtn" type="button">${escapeHtml(t("showOnChart"))}</button>
    </div>
  `;
  modal.hidden = false;
  card.querySelector(".popClose").onclick = hideEventModal;
  card.querySelector(".modalChartBtn").onclick = () => {
    hideEventModal();
    showEventOnChart(ticker, event.url || "", event.eventDate || "");
  };
  modal.onclick = (e) => {
    if (e.target === modal) hideEventModal();
  };
}

function findEvent(ticker, url, eventDate) {
  const item = state.data.tickerData[ticker];
  if (!item) return null;
  return (
    item.events.find((e) => (e.url || "") === url && String(e.eventDate || "") === String(eventDate)) || null
  );
}

function showEventOnChart(ticker, url, eventDate) {
  const event = findEvent(ticker, url, eventDate);
  if (!event) return;
  const item = state.data.tickerData[ticker];
  let needRender = ticker !== state.ticker;
  if (state.range !== "all") {
    const count = state.range === "30" ? 22 : 66;
    const prices = item.prices.filter((p) => p.close !== null);
    const firstVisible = prices.slice(-count)[0]?.date || "";
    if ((event.priceDate || "") < firstVisible) {
      state.range = "all";
      needRender = true;
    }
  }
  state.ticker = ticker;
  if (needRender) {
    renderTickerTabs();
    renderTicker();
  }
  document.querySelector(".chartWrap").scrollIntoView({ behavior: "smooth", block: "start" });
  const group = findMarkerGroupFor(event._idx);
  if (group) showEventPopover(event._idx, group, true);
  const card = document.querySelector(`#timeline [data-event-idx="${event._idx}"]`);
  if (card) {
    card.classList.add("flash");
    setTimeout(() => card.classList.remove("flash"), 2200);
  }
}

function syncRankingMarker(el, on) {
  if (el.dataset.ticker !== state.ticker) return;
  const event = findEvent(el.dataset.ticker, el.dataset.url || "", el.dataset.date || "");
  if (event) syncMarker(event._idx, on);
}

function isTwoPane() {
  return window.matchMedia("(min-width: 1240px)").matches;
}

// scrollIntoViewはページ全体まで動かしてしまう（三角ホバーのたびに画面が下がるバグの原因）。
// ニュース欄（.newsPane）の内側だけをスクロールしてカードを中央に寄せる。
let paneScrollFallback = null;
function paneScrollTo(target) {
  const pane = document.querySelector(".newsPane");
  if (!pane) return;
  const start = pane.scrollTop;
  if (Math.abs(target - start) < 2) return;
  // 気持ちよく滑ってピタッと止まる（ページ全体は動かさない）
  pane.scrollTo({ top: target, behavior: "smooth" });
  // smoothが効かない環境向けフォールバック: 動いていなければ直接ジャンプ
  clearTimeout(paneScrollFallback);
  paneScrollFallback = setTimeout(() => {
    if (Math.abs(pane.scrollTop - start) < 4) pane.scrollTop = target;
  }, 280);
}

function scrollCardIntoPane(card) {
  const pane = document.querySelector(".newsPane");
  if (!pane || !card) return;
  const paneRect = pane.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  paneScrollTo(Math.max(0, pane.scrollTop + (cardRect.top - paneRect.top) - pane.clientHeight / 2 + card.clientHeight / 2));
}

// その日のニュースゾーンの先頭カードをペイン上部（タブ・コントロールの下）に出す
function scrollZoneIntoPane(card) {
  const pane = document.querySelector(".newsPane");
  if (!pane || !card) return;
  const paneRect = pane.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const headerOffset = 96;
  paneScrollTo(Math.max(0, pane.scrollTop + (cardRect.top - paneRect.top) - headerOffset));
}

function syncCard(eventIdx, on) {
  // 表示中のタブに応じて同期先を切替: ニュース=時系列カード、インパクト分析=ランキング項目
  if (state.paneTab === "impact") {
    const item = state.data.tickerData[state.ticker];
    const ev = item && item.events[eventIdx];
    if (!ev) return;
    const target = [...document.querySelectorAll("#pane-impact .rankingItem")].find(
      (el) => el.dataset.url === String(ev.url || "") && el.dataset.date === String(ev.eventDate || "")
    );
    document.querySelectorAll("#pane-impact .rankingItem.syncHi").forEach((el) => {
      if (el !== target) el.classList.remove("syncHi");
    });
    if (!target) return;
    target.classList.toggle("syncHi", on);
    if (on && isTwoPane()) scrollCardIntoPane(target);
    return;
  }
  if (on) {
    document.querySelectorAll("#timeline .eventItem.syncHi").forEach((el) => {
      if (el.dataset.eventIdx !== String(eventIdx)) el.classList.remove("syncHi");
    });
  }
  const card = document.querySelector(`#timeline [data-event-idx="${eventIdx}"]`);
  if (!card) return;
  card.classList.toggle("syncHi", on);
  if (on && isTwoPane() && state.paneTab === "news") {
    scrollCardIntoPane(card);
  }
}

function syncMarker(eventIdx, on) {
  const group = findMarkerGroupFor(eventIdx);
  if (group) group.classList.toggle("syncHi", on);
}

// 1日1マーカー化により、三角は代表イベントのIDしか持たない。
// 代表でないイベントも data-day-events（その日の全件リスト）から所属マーカーを辿る。
function findMarkerGroupFor(eventIdx) {
  const exact = document.querySelector(`#priceChart .evGroup[data-event-idx="${eventIdx}"]`);
  if (exact) return exact;
  return [...document.querySelectorAll("#priceChart .evGroup")].find((g) =>
    String(g.dataset.dayEvents || "").split(",").includes(String(eventIdx))
  ) || null;
}


function activePrices(prices) {
  if (state.range === "all") return prices;
  const count = state.range === "30" ? 22 : 66;
  return prices.slice(-count);
}

function niceTicks(min, max, count = 5) {
  if (min === max) return [min];
  const span = max - min;
  const rawStep = span / Math.max(count - 1, 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const residual = rawStep / magnitude;
  const niceResidual = residual <= 1 ? 1 : residual <= 2 ? 2 : residual <= 5 ? 5 : 10;
  const step = niceResidual * magnitude;
  const niceMin = Math.floor(min / step) * step;
  const niceMax = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = niceMin; v <= niceMax + step * 0.5; v += step) ticks.push(Number(v.toFixed(6)));
  return ticks.slice(0, 8);
}

function renderRangeButtons() {
  const root = document.getElementById("rangeButtons");
  root.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.range === state.range);
    button.onclick = () => {
      state.range = button.dataset.range;
      renderTicker();
    };
  });
}

function movingAverage(prices, windowSize) {
  return prices.map((_, idx) => {
    if (idx + 1 < windowSize) return null;
    const slice = prices.slice(idx + 1 - windowSize, idx + 1).map((p) => p.close).filter((v) => v !== null && v !== undefined);
    if (slice.length !== windowSize) return null;
    return slice.reduce((sum, v) => sum + v, 0) / windowSize;
  });
}

function renderChart(item) {
  hideEventPopover(true);
  renderRangeButtons();
  const allPrices = item.prices.filter((p) => p.close !== null);
  const prices = activePrices(allPrices);
  const events = item.events.filter(
    (event) =>
      event.priceDate &&
      (event.priceDate >= (prices[0]?.date || "") || String(event.eventDate || "") >= (prices[0]?.date || "")) &&
      (event.priceDate <= (prices[prices.length - 1]?.date || ""))
  );
  const root = document.getElementById("priceChart");
  if (!prices.length) {
    root.innerHTML = `<div class="empty">${escapeHtml(t("emptyPrice"))}</div>`;
    return;
  }

  const width = 940;
  const height = 610;
  const pad = { top: 30, right: 96, bottom: 56, left: 64 };
  const chartW = width - pad.left - pad.right;
  const priceH = 300;
  const volumeGap = 24;
  const volumeH = 130;
  const oscGap = 20;
  const oscH = 50;
  const priceBottom = pad.top + priceH;
  const volumeTop = priceBottom + volumeGap;
  const volumeBaseY = volumeTop + volumeH;
  const ma5 = movingAverage(prices, 5);
  const ma20 = movingAverage(prices, 20);
  const closes = prices.map((p) => p.close).filter((v) => v !== null && v !== undefined);
  const highs = prices.map((p) => p.high || p.close).filter((v) => v !== null && v !== undefined);
  const lows = prices.map((p) => p.low || p.close).filter((v) => v !== null && v !== undefined);
  const maValues = [...ma5, ...ma20].filter((v) => v !== null && v !== undefined);
  const volumes = prices.map((p) => p.volume || 0);
  const mnavValues = prices.map((p) => p.mnav).filter((v) => v !== null && v !== undefined && !Number.isNaN(v));
  const minPriceRaw = Math.min(...lows, ...maValues);
  const maxPriceRaw = Math.max(...highs, ...maValues);
  const pricePadding = Math.max((maxPriceRaw - minPriceRaw) * 0.09, maxPriceRaw * 0.005, 0.5);
  const minPrice = minPriceRaw - pricePadding;
  const maxPrice = maxPriceRaw + pricePadding;
  const hasMnav = mnavValues.length > 0;
  const minMnavRaw = hasMnav ? Math.min(...mnavValues) : 0;
  const maxMnavRaw = hasMnav ? Math.max(...mnavValues) : 1;
  const mnavPadding = hasMnav ? Math.max((maxMnavRaw - minMnavRaw) * 0.08, maxMnavRaw * 0.02, 0.05) : 0;
  const minMnav = Math.max(0, minMnavRaw - mnavPadding);
  const maxMnav = hasMnav ? maxMnavRaw + mnavPadding : 1;
  const maxVol = Math.max(...volumes, 1);
  const x = (idx) => pad.left + (idx / Math.max(prices.length - 1, 1)) * chartW;
  const y = (value) => pad.top + (1 - (value - minPrice) / Math.max(maxPrice - minPrice, 1)) * priceH;
  const yMnav = (value) => pad.top + (1 - (value - minMnav) / Math.max(maxMnav - minMnav, 1)) * priceH;
  const volY = (value) => volumeBaseY - (value / maxVol) * volumeH;
  const dateIndex = new Map(prices.map((p, idx) => [p.date, idx]));
  // マーカーの描画位置は「開示日」。開示日が非営業日/範囲外の場合のみ反応日に寄せる。
  // （リターン計算は従来通り反応日=priceDate基準のまま）
  const displayIndexOf = (event) => {
    const byEventDate = dateIndex.get(String(event.eventDate || "").slice(0, 10));
    if (byEventDate !== undefined) return byEventDate;
    return dateIndex.get(event.priceDate);
  };
  const priceTicks = niceTicks(minPrice, maxPrice, 7);
  const mnavTicks = hasMnav ? niceTicks(minMnav, maxMnav, 5) : [];
  const volumeTicks = niceTicks(0, maxVol, 4);
  const latest = prices[prices.length - 1];
  const latestY = y(latest.close);
  const badgeY = Math.min(Math.max(latestY, pad.top + 16), volumeBaseY - 16);
  const first = prices[0];
  const rangeReturn = first.close ? ((latest.close - first.close) / first.close) * 100 : null;
  const high = Math.max(...prices.map((p) => p.high || p.close));
  const low = Math.min(...prices.map((p) => p.low || p.close));
  const totalVolume = prices.reduce((sum, p) => sum + (p.volume || 0), 0);
  const eventCount = events.length;
  const avgVolume = totalVolume / Math.max(prices.length, 1);
  const bodyWidth = Math.max(5, Math.min(15, chartW / prices.length * 0.62));

  document.getElementById("chartStats").innerHTML = `
    <div class="chartStat"><span>${escapeHtml(t("statPeriod"))}</span><strong>${first.date} - ${latest.date}</strong></div>
    <div class="chartStat"><span>${escapeHtml(t("statReturn"))}</span><strong class="${valueClass(rangeReturn)}">${fmtPct(rangeReturn)}</strong></div>
    <div class="chartStat"><span>${escapeHtml(t("statOHLC"))}</span><strong>O ${fmtNum(latest.open)} / H ${fmtNum(latest.high)} / L ${fmtNum(latest.low)} / C ${fmtNum(latest.close)}</strong></div>
    <div class="chartStat"><span>${escapeHtml(t("statHiLo"))}</span><strong>H ${fmtNum(high)} / L ${fmtNum(low)}</strong></div>
    <div class="chartStat"><span>${escapeHtml(t("statAvgVol"))}</span><strong>${fmtInt(avgVolume)}</strong></div>
    <div class="chartStat"><span>${escapeHtml(t("statEvents"))}</span><strong>${eventCount}${t("unit")}</strong></div>
  `;

  const candles = prices
    .map((p, idx) => {
      const open = p.open ?? p.close;
      const close = p.close;
      const highValue = p.high ?? Math.max(open, close);
      const lowValue = p.low ?? Math.min(open, close);
      const up = close >= open;
      const cx = x(idx);
      const bodyY = Math.min(y(open), y(close));
      const bodyH = Math.max(Math.abs(y(open) - y(close)), 2);
      return `
        <g class="candle ${up ? "up" : "down"}" data-idx="${idx}">
          <line x1="${cx}" y1="${y(highValue)}" x2="${cx}" y2="${y(lowValue)}" stroke-width="1.6" stroke-linecap="round" />
          <rect x="${cx - bodyWidth / 2}" y="${bodyY}" width="${bodyWidth}" height="${bodyH}" rx="1.4" stroke-width="1.3" />
        </g>
      `;
    })
    .join("");
  const maLine = (values, className, width = 2) =>
    values
      .map((value, idx) => (value === null || value === undefined ? "" : `${x(idx)},${y(value)}`))
      .join(" ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length > 1
      ? `<polyline class="${className}" fill="none" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" points="${values
          .map((value, idx) => (value === null || value === undefined ? "" : `${x(idx)},${y(value)}`))
          .join(" ")}" />`
      : "";
  const bars = prices
    .map((p, idx) => {
      const barH = volumeBaseY - volY(p.volume || 0);
      const open = p.open ?? p.close;
      const up = p.close >= open;
      const barWidth = Math.max(4, Math.min(13, chartW / prices.length * 0.58));
      return `<rect class="volBar ${up ? "up" : "down"}" data-idx="${idx}" x="${x(idx) - barWidth / 2}" y="${volY(p.volume || 0)}" width="${barWidth}" height="${barH}"></rect>`;
    })
    .join("");
  // mNAVは棒グラフを廃止し、オレンジのラインのみで表示する（ユーザー指定）。
  const mnavPoints = prices
    .map((p, idx) => (p.mnav === null || p.mnav === undefined || Number.isNaN(p.mnav) ? "" : `${x(idx)},${yMnav(p.mnav)}`))
    .join(" ")
    .trim();
  const mnavLine = hasMnav && mnavPoints.split(/\s+/).filter(Boolean).length > 1
    ? `<polyline class="mnavLine" fill="none" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" points="${mnavPoints}" />`
    : "";
  const priceGrid = priceTicks
    .map((tick) => {
      const yy = y(tick);
      return `
        <line class="gridLine" x1="${pad.left}" y1="${yy}" x2="${width - pad.right}" y2="${yy}" />
        <text class="axisLabel" x="${pad.left - 10}" y="${yy + 4}" text-anchor="end">${fmtNum(tick)}</text>
      `;
    })
    .join("");
  const mnavGrid = mnavTicks
    .map((tick) => {
      const yy = yMnav(tick);
      if (Math.abs(yy - badgeY) <= 18) return "";
      return `<text class="axisLabel mnavAxisLabel" x="${width - pad.right + 10}" y="${yy + 4}">${fmtMultiple(tick)}</text>`;
    })
    .join("");
  const volumeLabels = volumeTicks
    .filter((tick) => tick > 0)
    .map((tick) => {
      const yy = volY(tick);
      if (Math.abs(yy - badgeY) <= 18) return "";
      return `<text class="axisLabel" x="${width - pad.right + 10}" y="${yy + 4}">${fmtInt(tick)}</text>`;
    })
    .join("");
  const dateTicks = prices
    .map((p, idx) => ({ p, idx }))
    .filter(({ idx }) => idx === 0 || idx === prices.length - 1 || idx % Math.ceil(prices.length / 5) === 0)
    .map(({ p, idx }) => `<text class="axisLabel" x="${x(idx)}" y="${height - 22}" text-anchor="middle">${p.date.slice(5)}</text>`)
    .join("");
  const byDay = new Map();
  events.forEach((event) => {
    const idx = displayIndexOf(event);
    if (idx === undefined) return;
    if (!byDay.has(idx)) byDay.set(idx, []);
    byDay.get(idx).push(event);
  });
  // 三角は1日1個（積むと重なってバグる）。代表＝お金・株価に直結する最強の材料。
  // 同日の残りはポップアップに強い順で全件出す（data-day-eventsで受け渡し）。
  const eventDots = [...byDay.entries()]
    .map(([idx, dayEvents]) => {
      const sorted = sortByStrength(dayEvents);
      const event = sorted[0];
      const cls = tagClass(event.importance) || "d";
      const cx = x(idx);
      const markerY = y(prices[idx].high || prices[idx].close) - 18;
      return `
        <g class="evGroup" data-event-idx="${event._idx}" data-day-events="${sorted.map((e) => e._idx).join(",")}">
          <line class="evLine ${cls}" x1="${cx}" y1="${pad.top}" x2="${cx}" y2="${volumeBaseY}" stroke-width="1" stroke-dasharray="3 5" opacity="0.24" />
          <path class="evMark ${cls}" d="M ${cx} ${markerY - 7} L ${cx + 7} ${markerY + 5.5} L ${cx - 7} ${markerY + 5.5} Z" />
          <circle class="evHit" cx="${cx}" cy="${markerY}" r="13" fill="transparent" />
        </g>
      `;
    })
    .join("");
  const oscTop = volumeBaseY + oscGap;
  const oscBaseY = oscTop + oscH;
  const oscillator = [...byDay.entries()]
    .map(([idx, dayEvents]) => {
      const event = pickRepresentative(dayEvents);
      const rel = computeRelevance(event);
      // 反応していない材料まで棒を出すと意味が薄れる。本当に反応した(High≥70)日だけ表示する。
      if (rel.score === null || rel.score < 70) return "";
      const cx = x(idx);
      const topY = oscBaseY - (rel.score / 100) * oscH;
      return `
        <g class="oscGroup rel-${rel.level}" data-event-idx="${event._idx}">
          <title>${escapeHtml(event.eventDate)} ${escapeHtml(t("relevance"))} ${rel.score} (${escapeHtml(shortText(displayTitle(event), 40))})</title>
          <line class="oscStem" x1="${cx}" y1="${oscBaseY}" x2="${cx}" y2="${topY}" />
          <circle class="oscDot" cx="${cx}" cy="${topY}" r="3.4" />
        </g>
      `;
    })
    .join("");
  const oscFrame = `
    <line class="gridStrong" x1="${pad.left}" y1="${oscBaseY}" x2="${width - pad.right}" y2="${oscBaseY}" />
    <line class="gridLine" x1="${pad.left}" y1="${oscTop}" x2="${width - pad.right}" y2="${oscTop}" />
    <text class="axisLabel" x="${pad.left - 10}" y="${oscTop + 4}" text-anchor="end">100</text>
    <text class="axisLabel" x="${pad.left - 10}" y="${oscBaseY + 4}" text-anchor="end">0</text>
    <text class="axisTitle" x="${pad.left}" y="${oscTop - 7}">${escapeHtml(t("axisRelevance"))}</text>
  `;
  const alertMarks = (item.officialGapAlerts || [])
    .filter((a) => dateIndex.has(a.date))
    .map((a) => {
      const idx = dateIndex.get(a.date);
      const cx = x(idx);
      const my = pad.top + 10;
      return `
        <g class="alGroup" data-alert-date="${escapeHtml(a.date)}">
          <line class="alLine" x1="${cx}" y1="${pad.top}" x2="${cx}" y2="${volumeBaseY}" />
          <circle class="alBadge" cx="${cx}" cy="${my}" r="7" />
          <text class="alQ" x="${cx}" y="${my + 3.5}" text-anchor="middle">?</text>
        </g>
      `;
    })
    .join("");
  const latestX = x(prices.length - 1);
  const latestLine = `<line class="latestLine" x1="${pad.left}" y1="${latestY}" x2="${width - pad.right}" y2="${latestY}" />`;
  const priceCcy = currencySymbol(item.summary.marketCapCurrency);

  root.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${item.ticker} price chart">
      <rect class="chartCanvas" x="0" y="0" width="${width}" height="${height}" />
      ${priceGrid}
      <line class="gridStrong" x1="${pad.left}" y1="${priceBottom}" x2="${width - pad.right}" y2="${priceBottom}" />
      <line class="gridStrong" x1="${pad.left}" y1="${volumeBaseY}" x2="${width - pad.right}" y2="${volumeBaseY}" />
      <line class="gridLine" x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${volumeBaseY}" />
      <line class="gridLine" x1="${width - pad.right}" y1="${pad.top}" x2="${width - pad.right}" y2="${volumeBaseY}" />
      <text class="axisTitle" x="${pad.left}" y="13">${escapeHtml(t("axisPrice"))} (${escapeHtml(priceCcy)})</text>
      <text class="axisTitle mnavAxisTitle" x="${width - pad.right}" y="13" text-anchor="end">${escapeHtml(t("axisMnav"))}</text>
      <text class="axisTitle" x="${pad.left}" y="${volumeTop - 6}">${escapeHtml(t("axisVolume"))}</text>
      ${latestLine}
      ${mnavLine}
      ${mnavGrid}
      ${candles}
      ${maLine(ma5, "ma5line", 2.3)}
      ${maLine(ma20, "ma20line", 2.3)}
      ${bars}
      ${volumeLabels}
      ${oscFrame}
      ${oscillator}
      ${alertMarks}
      ${eventDots}
      <circle class="latestDot" cx="${latestX}" cy="${latestY}" r="4.5" />
      <rect class="priceBadge" x="${width - pad.right + 5}" y="${badgeY - 14}" width="${pad.right - 10}" height="28" rx="6" />
      <text class="priceBadgeText" x="${width - pad.right / 2}" y="${badgeY + 4}" text-anchor="middle">${fmtPrice(latest.close, item.summary.marketCapCurrency)}</text>
      ${dateTicks}
    </svg>
  `;
  root.querySelectorAll(".evGroup").forEach((group) => {
    const idx = Number(group.dataset.eventIdx);
    group.addEventListener("click", () => showEventPopover(idx, group, true));
    group.addEventListener("mouseenter", () => {
      clearTimeout(popoverShowTimer);
      clearTimeout(popoverHideTimer);
      popoverShowTimer = setTimeout(() => showEventPopover(idx, group, false), 100);
      syncCard(idx, true);
    });
    group.addEventListener("mouseleave", () => {
      clearTimeout(popoverShowTimer);
      scheduleHidePopover();
      syncCard(idx, false);
    });
  });
  {
    const svg = root.querySelector("svg");
    let hoverIdx = null;
    svg.addEventListener("mousemove", (e) => {
      if (e.target.closest(".evGroup, .alGroup, .oscGroup")) return;
      const el = e.target.closest(".candle, .volBar");
      if (!el) {
        if (hoverIdx !== null) {
          hoverIdx = null;
          clearTimeout(popoverShowTimer);
          scheduleHidePopover();
        }
        return;
      }
      const idx = Number(el.dataset.idx);
      if (idx === hoverIdx) return;
      hoverIdx = idx;
      clearTimeout(popoverShowTimer);
      clearTimeout(popoverHideTimer);
      const prevClose = idx > 0 ? prices[idx - 1].close : null;
      popoverShowTimer = setTimeout(() => showPricePopover(prices[idx], prevClose, el), 100);
    });
    svg.addEventListener("mouseleave", () => {
      hoverIdx = null;
      clearTimeout(popoverShowTimer);
      scheduleHidePopover();
    });
  }
  root.querySelectorAll(".alGroup").forEach((group) => {
    const date = group.dataset.alertDate;
    group.addEventListener("click", () => showAlertPopover(date, group, true));
    group.addEventListener("mouseenter", () => {
      clearTimeout(popoverShowTimer);
      clearTimeout(popoverHideTimer);
      popoverShowTimer = setTimeout(() => showAlertPopover(date, group, false), 100);
    });
    group.addEventListener("mouseleave", () => {
      clearTimeout(popoverShowTimer);
      scheduleHidePopover();
    });
  });

  // スマホ: 横スクロールするチャートは初期表示で右端(最新)を見せ、左へスワイプで過去へ遡れるようにする。
  // レイアウト(min-width)適用後に確実に寄せるため少し遅延させて設定する。
  setTimeout(() => {
    root.scrollLeft = root.scrollWidth;
  }, 60);
}

function renderTimeline(item) {
  let events = item.events
    .filter((event) => event.eventDate)
    .sort((a, b) => {
      const dateCmp = String(b.eventDate).localeCompare(String(a.eventDate));
      if (dateCmp !== 0) return dateCmp;
      // 同日: 公式（A/一次）を起点として先頭に
      const rankCmp = String(a.importance || "Z").localeCompare(String(b.importance || "Z"));
      if (rankCmp !== 0) return rankCmp;
      return (MEDIUM_PRIORITY[mediumOf(a)] ?? 9) - (MEDIUM_PRIORITY[mediumOf(b)] ?? 9);
    });
  if (state.filter === "impact") {
    // 高インパクトのみ: 関連度スコアがHigh（株価・出来高がしっかり反応した材料）
    events = events.filter((event) => computeRelevance(event).level === "high");
  } else if (state.filter === "A") {
    events = events.filter((event) => /^[SA]/.test(String(event.importance)));
  } else if (state.filter !== "all") {
    events = events.filter((event) => String(event.importance).startsWith(state.filter));
  }
  events = events.slice(0, 60);

  document.getElementById("timeline").innerHTML = events.length
    ? events.map(renderEventItem).join("")
    : `<div class="empty">${escapeHtml(t("emptyEvents"))}</div>`;
  document.querySelectorAll("#timeline .eventItem[data-event-idx]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const idx = Number(el.dataset.eventIdx);
      const ev = state.data.tickerData[state.ticker].events[idx];
      if (!ev) return;
      // スマホは別画面なのでチャート連動せず、詳細モーダル（→元リンクへ飛べる）を開く
      if (isMobileView()) {
        openEventModal(state.ticker, idx);
        return;
      }
      // PCはクリックでチャートの該当三角へ（ピン留め発光＋ポップアップ）
      showEventOnChart(state.ticker, ev.url || "", ev.eventDate || "");
    });
    el.addEventListener("mouseenter", () => syncMarker(el.dataset.eventIdx, true));
    el.addEventListener("mouseleave", () => syncMarker(el.dataset.eventIdx, false));
  });
}

function bindCardLinks(rootSelector) {
  document.querySelectorAll(`${rootSelector} .clickable[data-url]`).forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const url = safeExternalUrl(el.dataset.url);
      if (url) window.open(url, "_blank", "noopener");
    });
  });
}

// 材料後に株価がどれだけ動いたか（選択中ホライズン）でカードの縁色を変える。
// ±20%以上=強、±10%以上=中。上昇/下落で色を分け、重要ニュースが一目で分かるようにする。
function impactClass(event) {
  const v = event[horizonReturnKey()];
  if (v === null || v === undefined) return "";
  const a = Math.abs(v);
  if (a >= 20) return v > 0 ? "impHiUp" : "impHiDown";
  if (a >= 10) return v > 0 ? "impMidUp" : "impMidDown";
  return "";
}

function renderEventItem(event) {
  const sourceUrl = safeExternalUrl(event.url);
  return `
    <article class="eventItem ${sourceUrl ? "clickable" : ""} ${impactClass(event)}" data-event-idx="${event._idx}" data-url="${escapeHtml(sourceUrl)}">
      <div class="eventTop">
        <span class="eventTitle">${escapeHtml(shortText(displayTitle(event), 92))}</span>
        <span class="eventReturn"><small>${escapeHtml(state.lang === "ja" ? `公開${t(state.horizon)}` : t(state.horizon))}</small><b class="${valueClass(event[horizonReturnKey()])}">${fmtPct(event[horizonReturnKey()])}</b></span>
      </div>
      <p class="eventSummary">${escapeHtml(shortText(displaySummary(event), 180))}</p>
      <div class="tagRow">
        <span class="tag ${tagClass(event.importance)}">${escapeHtml(tx(event.importance) || t("unclassified"))}</span>
        ${mediumBadge(event)}
        ${relevanceTag(event)}
        <span class="tag ghost">${escapeHtml(event.eventDate || "-")}</span>
        <span class="tag ghost">${escapeHtml(tx(event.proof) || t("noProof"))}</span>
      </div>
      <div class="tagRow">
        <span class="tag">${escapeHtml(t("day0"))} ${fmtPct(event.day0Return)}</span>
        <span class="tag">${escapeHtml(t("volMult"))} ${fmtNum(event.volumeMultiple)}x</span>
        ${sourceLink(sourceUrl)}
      </div>
    </article>
  `;
}

function highlightAlertOnChart(date) {
  if (!document.querySelector(`#priceChart .alGroup[data-alert-date="${date}"]`) && state.range !== "all") {
    state.range = "all";
    renderTicker();
  }
  document.querySelector(".chartWrap").scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelectorAll("#priceChart .alGroup.hot").forEach((g) => g.classList.remove("hot"));
  const group = document.querySelector(`#priceChart .alGroup[data-alert-date="${date}"]`);
  if (group) {
    group.classList.add("hot");
    setTimeout(() => group.classList.remove("hot"), 3200);
  }
}

function renderAlerts(alerts) {
  document.getElementById("alerts").innerHTML = alerts.length
    ? alerts
        .slice()
        .sort((a, b) => String(b.date).localeCompare(String(a.date)))
        .map(
          (alert) => `
            <article class="alertItem clickable" data-alert-date="${escapeHtml(alert.date)}" title="${escapeHtml(t("viewOnChart"))}">
              <div class="eventTop">
                <span class="eventTitle">${escapeHtml(alert.date)} ${escapeHtml(alert.ticker)}</span>
                <b class="${valueClass(alert.changePct)}">${fmtPct(alert.changePct)}</b>
              </div>
              <div class="tagRow">
                <span class="tag d">${escapeHtml(tx(alert.status))}</span>
                <span class="tag">${escapeHtml(txParts(alert.reason))}</span>
                <span class="tag">${escapeHtml(t("nearbyEvents"))} ${alert.nearbyEventCount ?? 0}${t("unit")}</span>
                ${(alert.nextDayOfficial || []).map((title) => {
                  const label = typeof title === "object" ? (title[state.lang] || title.ja || title.en || "") : title;
                  return `<span class="tag c" title="${escapeHtml(t("nextDayIrHint"))}">${escapeHtml(t("nextDayIr"))}: ${escapeHtml(label)}</span>`;
                }).join("")}
                <span class="tag">${escapeHtml(t("nearbyAttention"))} ${alert.nearbyAttentionCount ?? 0}${t("unit")}</span>
              </div>
              <p class="eventSummary">${escapeHtml(t("close"))} ${fmtNum(alert.close)} / ${escapeHtml(t("volume"))} ${fmtInt(alert.volume)} / ${escapeHtml(t("volumeMultiple"))} ${fmtNum(alert.volumeMultiple)}x</p>
              ${(alert.candidates || []).length ? `
              <div class="candBlock">
                <span class="modalLabel">${escapeHtml(t("candidatesLabel"))}</span>
                ${(alert.candidates || [])
                  .map(
                    (c) => `
                  <div class="candRow">
                    <span class="tag ghost">${escapeHtml(c.type || "")}${c.confidence ? ` · ${escapeHtml(state.lang === "en" ? ({"高":"High","中":"Med","低":"Low"}[String(c.confidence).charAt(0)] || c.confidence) : c.confidence)}` : ""}</span>
                    <span class="candText">${escapeHtml((state.lang === "en" ? c.summaryEn : c.summaryJa) || c.summary || "")}</span>
                    ${sourceLink(c.url, "↗", "candLink")}
                  </div>`
                  )
                  .join("")}
              </div>` : ""}
            </article>
          `
        )
        .join("")
    : `<div class="empty">${escapeHtml(t("emptyAlerts"))}</div>`;
  document.querySelectorAll("#alerts .alertItem[data-alert-date]").forEach((el) => {
    el.addEventListener("click", () => highlightAlertOnChart(el.dataset.alertDate));
  });
}

function horizonReturnKey() {
  return `${state.horizon}Return`;
}

function dedupeForRanking(events) {
  // 同銘柄・同日・同タイトル（同フォームの複数提出など）は株価影響も同一なので1件に集約
  const seen = new Set();
  return events.filter((e) => {
    const k = `${e.ticker}|${e.eventDate}|${displayTitle(e)}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function rankingSets(events) {
  const key = horizonReturnKey();
  // 公式が同日にある記事（重複報道）は代表にしない
  const pool = dedupeForRanking(events.filter((e) => !isRedundantCoverage(e, events)));
  const withReturn = pool.filter((e) => e[key] !== null && e[key] !== undefined);
  return {
    key,
    // 上昇/下落とも±10%以上のみ（9.9%以下は足切り。小さい動きはインパクトと呼ばない）
    gain: withReturn.filter((e) => e[key] >= 10).sort((a, b) => b[key] - a[key]).slice(0, 8),
    drop: withReturn.filter((e) => e[key] <= -10).sort((a, b) => a[key] - b[key]).slice(0, 8),
    volume: pool
      .filter((e) => (e.volumeMultiple ?? 0) >= RANKING_VOL_MIN)
      .sort((a, b) => b.volumeMultiple - a.volumeMultiple)
      .slice(0, 8),
  };
}

function updateRankingHeaders() {
  const h = state.lang === "ja" ? `公開${t(state.horizon)}` : `${t(state.horizon)} ${t("afterRelease")}`;
  const map = {
    impactGainH: `${t("colGain")} · ${h}`,
    globalGainH: `${t("colGain")} · ${h}`,
    impactDropH: `${t("colDrop")} · ${h}`,
    globalDropH: `${t("colDrop")} · ${h}`,
    impactVolH: `${t("colVol")}`,
    globalVolH: `${t("colVol")}`,
  };
  Object.entries(map).forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  });
}

function bindFilterButtons() {
  document.querySelectorAll(".filterButtons button").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.filter);
    button.onclick = () => {
      state.filter = button.dataset.filter;
      renderTimeline(state.data.tickerData[state.ticker]);
      bindFilterButtons();
    };
  });
}

function bindHorizonButtons() {
  document.querySelectorAll(".horizonButtons button").forEach((button) => {
    button.classList.toggle("active", button.dataset.horizon === state.horizon);
    button.textContent = t(button.dataset.horizon);
    button.onclick = () => {
      state.horizon = button.dataset.horizon;
      renderTickerRankings(state.data.tickerData[state.ticker]);
      renderTimeline(state.data.tickerData[state.ticker]);
      bindHorizonButtons();
      updateRankingHeaders();
    };
  });
}

function renderTickerRankings(item) {
  const sets = rankingSets(item.events.filter((event) => event.isOfficialCatalyst));
  renderRankingList("tickerGainRanking", sets.gain, sets.key);
  renderRankingList("tickerDropRanking", sets.drop, sets.key);
  renderRankingList("tickerVolumeRanking", sets.volume, "volumeMultiple", "x");
}

function renderRankingList(id, events, key, suffix = "%") {
  if (!document.getElementById(id)) return;
  document.getElementById(id).innerHTML = events.length
    ? `
      <div class="rankingList">
        ${events
          .map((event) => {
            const value = event[key];
            const formatted = suffix === "x" ? `${fmtNum(value)}x` : fmtPct(value);
            const sourceUrl = safeExternalUrl(event.url);
            return `
              <article class="rankingItem ${sourceUrl ? "clickable" : ""}" title="${escapeHtml(t("viewOnChart"))}" data-ticker="${escapeHtml(event.ticker || state.ticker)}" data-url="${escapeHtml(sourceUrl)}" data-date="${escapeHtml(event.eventDate || "")}">
                <div class="rankingTop">
                  <span class="rankingTitle">${escapeHtml(shortText(displayTitle(event), 66))}</span>
                  <span class="rankingValue ${suffix === "x" ? "" : valueClass(value)}">${formatted}</span>
                </div>
                <div class="tagRow">
                  <span class="tickChip" style="background:${colors[event.ticker || state.ticker] || "var(--muted)"}">${escapeHtml(event.ticker || state.ticker)}</span>
                  <span class="tag ${tagClass(event.importance)}">${escapeHtml(tx(event.importance))}</span>
                  ${mediumBadge(event)}
                  <span class="tag ghost">${escapeHtml(event.eventDate)}</span>
                  ${sourceLink(sourceUrl)}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `
    : `<div class="empty">${escapeHtml(t("emptyRank"))}</div>`;
  document.querySelectorAll(`#${id} .rankingItem[data-ticker]`).forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      // スマホは別画面なのでチャート連動せず、詳細モーダルを開く
      if (isMobileView()) {
        const ev = findEvent(el.dataset.ticker, el.dataset.url || "", el.dataset.date || "");
        if (ev) openEventModal(el.dataset.ticker, ev._idx);
        return;
      }
      showEventOnChart(el.dataset.ticker, el.dataset.url || "", el.dataset.date || "");
    });
    el.addEventListener("mouseenter", () => syncRankingMarker(el, true));
    el.addEventListener("mouseleave", () => syncRankingMarker(el, false));
  });
}

function renderDefinitions() {
  if (state.lang === "en") {
    document.getElementById("definitions").innerHTML = `
    <article class="definitionCard">
      <h4>Collection & judgment rules (full)</h4>
      <ul>
        <li><b>Source hierarchy</b>: 1) company disclosures (TDnet / SEC / exchange / own wire releases / official site) 2) official & principal X 3) allowlisted podcast appearances 4) allowlisted media articles (secondary, reference only).</li>
        <li><b>Automated collectors</b>: TDnet (yanoshin API), SEC EDGAR, GlobeNewswire org RSS, Onward podcast RSS, YouTube Data API, Grok x_search.</li>
        <li><b>Dates</b>: event date = official announcement date. US names use ET, Japanese names use JST. After-close (JP 15:30 / US 16:00) shifts the price-reaction day to the next session; markers sit on the announcement date.</li>
        <li><b>Day 0</b>: the first trading session the market can react to the release (pre-open / intraday = same day; after-close = next session). +1d/+3d… count trading days from Day 0.</li>
        <li><b>X acceptance</b>: official/principal accounts only; replies and posts under 10k impressions are rejected; third-party posts need 300k+ impressions.</li>
        <li><b>Same-day multiples</b>: all are listed; the most official one represents the day on the chart; articles are dropped from rankings when an official A event exists that day.</li>
        <li><b>No catalyst</b>: flagged only beyond the stock's own volatility (3σ, ±15% floor / volume 5x / 2σ x 3x combo). A next-session IR is shown as context, never as an excuse - causality is judged by humans, aided by the investigation candidates shown on each alert.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>Importance ranks</h4>
      <ul>
        <li><b>S: Official disclosure</b> - SEC / TDnet / exchange notices / the company's own wire releases / official site. The regulatory-grade primary tier.</li><li><b>A: Official & principal X</b> - official accounts and principals' own posts. Replies and posts under 10k impressions are rejected.</li>
        <li><b>B: Curated media/appearance</b> - Allowlisted article media (Bloomberg/Reuters/WSJ-class finance & econ press, CoinDesk/The Block-class crypto press, PR Times/CoinPost/Neweconomy for Japan, IR wire services) and allowlisted podcast appearances. Even if officially confirmed, a media URL makes it B, not A.</li>
        <li><b>C/D</b> - Individual commentary, retail X posts, unknown YouTube channels, unclear sources. Kept in the collection logs but never shown on this analysis screen.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>Evidence types</h4>
      <ul>
        <li><b>YouTube Data API / raw match</b> - Video ID matches a saved raw JSON.</li>
        <li><b>Grok x_search / saved URL match</b> - Structured from x_search results, URL preserved in saved CSV/JSON.</li>
        <li><b>SEC / URL available</b> - SEC filing URL retained.</li>
        <li><b>IR/disclosure / URL available</b> - TDnet/IR disclosure PDF or IR URL retained.</li>
        <li><b>Official site/IR / URL available</b> - Company official site, official News, or IR page URL retained.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>How catalysts are judged</h4>
      <ul>
        <li>Price-moving catalysts are primarily official announcements, SEC/IR filings, company releases, official X, and principals' own X.</li>
        <li>Official URLs (site, IR, SEC, official X, principal's X) take priority over media articles.</li>
        <li>The same content without an official URL is treated as a rank-B reference, not an official catalyst.</li>
        <li>X posts count only from official accounts, insiders, or public figures themselves.</li>
        <li>Third-party X is excluded; the only exception is clear viral posts with 300k+ impressions.</li>
        <li>Rank B is strict: podcast/YouTube appearances count only if on the allowlist of well-known US podcasts / major financial media.</li>
        <li>A title merely mentioning a public figure is marked "mention / unverified" and never asserted as the cause.</li>
        <li>Large moves with no official material found are marked "no official catalyst identified" - never guessed.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>YouTube/Podcast acceptance</h4>
      <ul>
        <li>Allowlisted podcasts (US YouTube Podcast Top10 note) or major financial media (CNBC, Bloomberg, Yahoo Finance, etc.).</li>
        <li>Outside the allowlist, a video still qualifies if the target company's CEO/officer/manager appears in person in a formal podcast interview (Pomp-class mid-size shows included).</li>
        <li>Commentary/explainer channels, retail-investor YouTubers, and clip channels are always excluded - even with the principal's name in the title, and regardless of view count.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>Impact vs. Reaction</h4>
      <ul>
        <li><b>Impact</b> = how big the move was: post-event returns (+1d/+3d/+5d/+10d) and volume multiple. The ranking tabs sort by this.</li>
        <li><b>Reaction (0-100)</b> = how strongly the market reacted around this material: initial move through the next trading day x volume x direction consistency. It measures observed reaction, NOT proven causality.</li>
        <li>A big +5d move with no same-day reaction scores low - "high impact, low reaction" flags that something else likely drove the price.</li><li><b>⟳ Echo flag</b>: media/B-rank items published 1-3 days after an A-rank official material are marked as possible echoes - their reaction score may belong to the original disclosure.</li>
        <li>Negative-toned materials are scored in reverse: a drop counts as consistent.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>Price impact</h4>
      <ul>
        <li>Returns are computed from the prior trading day's close to the event day and +1/+3/+5/+10 trading days.</li>
        <li>Events on non-trading days shift to the next trading day.</li>
        <li>Events outside the price window are not computed and get a warning note.</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>Unexplained move alerts (no catalyst)</h4>
      <ul>
        <li>Moves within the stock's normal volatility are never flagged (a ±5% day is ordinary for these names).</li>
        <li>Price beyond 3σ of 20-day volatility (with a ±15% floor).</li>
        <li>Volume at 5x or more of the trailing 20-day average.</li>
        <li>Price beyond 2σ (≥10% floor) combined with volume 3x or more.</li>
        <li><b>Opening gap ≥5% with volume ≥3× the previous day</b> — a move that cannot happen without a catalyst, flagged even if it slips past the σ rules.</li>
        <li>Only such days with no official/public-figure material same day ±1 trading day are marked "no catalyst".</li>
        <li><b>Initial-move rule</b>: the flag goes only on the first day of a move (no flag if one exists within the prior 5 sessions — momentum continuation days are not re-flagged). The catalyst that attracts flow must exist at the start. Materials released during the run are still recorded as events.</li>
        <li>A surviving "no catalyst" flag means <b>the investigation is not finished</b> — it is always followed up (investigate_alerts etc.) and candidates are shown on each card for a human to judge.</li>
      </ul>
    </article>
  `;
    return;
  }
  document.getElementById("definitions").innerHTML = `
    <article class="definitionCard">
      <h4>収集・判定ルール（全文）</h4>
      <ul>
        <li><b>情報源の優先順位</b>: ①会社の開示（TDnet／SEC／取引所／自社ワイヤーリリース／公式サイト）②公式X・本人X ③許可リストのPodcast出演 ④許可リストのメディア記事（二次情報・参考扱い）。</li>
        <li><b>自動収集</b>: TDnet（やのしんAPI）・SEC EDGAR・GlobeNewswire会社別RSS・Onward Podcast RSS・YouTube Data API・Grok x_search。</li>
        <li><b>日付</b>: イベント日＝公式発表日。米国銘柄は米東部時間、日本株は日本時間。引け後（日15:30／米16:00）の発表は株価反応日を翌営業日にずらす。チャートのマーカーは発表日に置く。</li>
        <li><b>Day0</b>: 発表後に最初に市場が反応できる立会日（寄り前・場中＝当日／引け後＝翌営業日）。+1営業日/+3営業日…はDay0からの営業日数。</li>
        <li><b>Xの採用基準</b>: 公式・本人アカウントのみ。リプライおよび1万インプレッション未満は不採用。第三者投稿は30万インプレッション以上のみ例外採用。</li>
        <li><b>同日に複数ある場合</b>: 全部載せる。チャートの代表は公式性が最も高いもの。公式Aがある日の記事はランキングから除外（重複報道）。</li>
        <li><b>材料不明</b>: 銘柄自身のボラティリティを超えた時だけ付ける（3σ・下限±15%／出来高5倍／2σ×3倍複合）。翌営業日のIRは「言い訳」にせず文脈として併記し、各アラートに調査候補を表示して人間が照合・判断する。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>重要度ランク</h4>
      <ul>
        <li><b>S: 公式開示</b> - SEC・TDnet・取引所通知・自社ワイヤーリリース・公式サイト。当局・会社の正式ディスクロージャー層。</li><li><b>A: 公式X・本人X</b> - 公式アカウントと本人の発信。リプライ・1万インプレッション未満は不採用。</li>
        <li><b>B: 厳選メディア/出演</b> - 許可リストの記事メディア（Bloomberg/Reuters/WSJ級の金融・経済メディア、CoinDesk/The Block級のクリプトメディア、日本はPR TIMES/CoinPost/あたらしい経済/CoinDesk Japan等、IRワイヤー）と許可Podcast出演。公式確認があってもURLがメディアならAではなくB。</li>
        <li><b>C/D</b> - 個人解説、投資家X、無名YouTube、不明瞭な情報。収集ログには残すが、この分析画面には表示しない。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>取得根拠</h4>
      <ul>
        <li><b>YouTube Data API / raw一致</b> - 動画IDが保存済みraw JSONと一致。</li>
        <li><b>Grok x_search / 保存URL一致</b> - x_search結果から構造化し、保存CSV/JSONにURLが残っている。</li>
        <li><b>SEC / URLあり</b> - SEC提出書類URLを保持。</li>
        <li><b>IR/開示 / URLあり</b> - TDnet/IR開示PDFまたはIR URLを保持。</li>
        <li><b>公式サイト/IR / URLあり</b> - 会社公式サイト、公式News、IRページのURLを保持。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>株価材料の考え方</h4>
      <ul>
        <li>株価を動かす主因は、原則として公式発表・SEC/IR・会社発表・公式X・関係者本人のXなどの直接発信を優先する。</li>
        <li>公式/関係者情報は、メディア記事より公式サイト、IR、SEC、公式X、本人Xのリンクを優先する。</li>
        <li>同じ内容でも公式URLが取れていない外部メディア記事は、公式材料ではなくBランクの参考材料として扱う。</li>
        <li>Xは公式アカウント、関係者本人、公人本人の発信だけを採用する。</li>
        <li>第三者Xは原則除外し、例外は30万インプレッション以上の明確なバズ投稿だけにする。</li>
        <li>Bランクはかなり厳しく見る。PodcastやYouTube出演は、米国で著名なPodcast/大手金融メディアの許可リストにあるものだけ残す。</li>
        <li>タイトルに公人名が入るだけのものは「公人言及/要確認」とし、原因として断定しない。</li>
        <li>大きく動いた日に公式材料が見つからない場合は、原因を断定せず「材料不明」とする。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>YouTube/Podcast採用条件</h4>
      <ul>
        <li>許可リスト（US YouTube Podcast Top10ノート由来）のPodcast、またはCNBC/Bloomberg/Yahoo Financeなどの大手金融メディア。</li>
        <li>リスト外でも、対象企業のCEO/役員/運用者本人が出演するフォーマルなPodcastインタビューは採用する（Pomp級の中規模番組を想定）。</li>
        <li>解説系・投資系YouTuber・切り抜きは、本人名がタイトルに入っていても、再生数に関係なく除外する。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>インパクトと市場反応の違い</h4>
      <ul>
        <li><b>インパクト</b>＝動きの大きさ。イベント後の期間別リターン（+1d/+3d/+5d/+10d）と出来高倍率。ランキングタブはこれで並ぶ。</li>
        <li><b>市場反応（0-100）</b>＝その材料の周辺で市場がどれだけ反応したか。翌営業日までの初動×出来高×方向整合。観測された反応であり、因果の証明ではない。</li>
        <li>5日後に大きく動いていても当日ほぼ無反応ならスコアは低い——「インパクト大・反応低」は別材料の疑い。</li><li><b>⟳ 余波フラグ</b>: Aランク公式材料の1〜3日後に出たメディア/Bランク材料には⟳を付け、「反応の主因は元の開示かもしれない」ことを明示する。</li>
        <li>ネガティブ材料（訂正・損失・注意喚起等）は逆向きに判定し、下がれば方向一致とする。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>株価影響</h4>
      <ul>
        <li>前営業日終値を基準に、イベント日・翌営業日・3/5/10営業日後の終値変化を計算。</li>
        <li>イベントが休場日に出た場合は次の取引日に寄せる。</li>
        <li>価格取得期間外のイベントは計算せず、分析メモに警告を出す。</li>
      </ul>
    </article>
    <article class="definitionCard">
      <h4>材料不明アラート</h4>
      <ul>
        <li>その銘柄の通常ボラティリティ内の動きには付けない（翌日±5%は普通、という考え方）。</li>
        <li>価格が20日ボラティリティの3σ超（ただし最低±15%）。</li>
        <li>出来高が直近20営業日平均の5倍以上。</li>
        <li>価格2σ超（最低±10%）かつ出来高3倍以上。</li>
        <li><b>窓開け±5%以上かつ出来高が前日比3倍以上</b>——材料が存在しなければ起きない動きなので、σ基準を素通りしても必ず炙り出す。</li>
        <li>上記に該当し、同日・前後1営業日に公式/公人材料がない日だけを「材料不明」とする。</li>
        <li><b>初動ルール</b>: フラグは需給の初動だけに付ける（直近5営業日以内にフラグ済みならモメンタム継続日として付けない）。需給を呼び込む材料は必ず最初にあるはず。継続期間中に出たIR等は通常どおりイベントとして記録する。</li>
        <li>「材料不明」が残る＝<b>調査が不十分であるサイン</b>。investigate_alerts等で必ず一次調査し、候補をカードに併記して人間が判断する。</li>
      </ul>
    </article>
  `;
}

// 収集ジョブの実行状況（右上ボタン→ポップアップ）。job_status.json はジョブがVPSへ同梱配信する。
async function initJobStatus() {
  const btn = document.getElementById("jobStatusBtn");
  if (!btn) return;
  let data = null;
  try {
    data = await (await fetch("./data/job_status.json", { cache: "no-store" })).json();
  } catch (e) {
    /* まだ実行履歴なし */
  }
  const runs = (data && data.runs) || [];
  const latest = runs[0];
  btn.classList.remove("ok", "partial", "fail", "none");
  btn.classList.add(latest ? (latest.status === "OK" ? "ok" : latest.status === "PARTIAL" ? "partial" : "fail") : "none");
  if (latest) btn.title = `${latest.job} · ${latest.status} · ${latest.finished || latest.started || ""}`;
  btn.onclick = () => renderJobStatus(runs, data && data.updated);
}

function renderJobStatus(runs, updated) {
  const modal = document.getElementById("jobStatusModal");
  const card = modal.querySelector(".modalCard");
  card.className = "modalCard";
  const head = `<div class="popHead"><span class="popDate">${escapeHtml(t("jobStatusTitle"))}</span><button class="popClose" type="button" aria-label="close">&times;</button></div>`;
  if (!runs.length) {
    card.innerHTML = `${head}<p class="modalSummary">${escapeHtml(t("jobStatusNone"))}</p>`;
  } else {
    card.innerHTML = `${head}
      <p class="modalLabel">${escapeHtml(t("jobStatusUpdated"))}: ${escapeHtml(updated || "-")}</p>
      ${runs.map((r) => `
        <div class="jobRun">
          <div class="jobRunHead"><b>${escapeHtml(r.job)}</b><span class="jobTime">${escapeHtml(r.finished || r.started || "")}</span><span class="jobBadge ${r.status.toLowerCase()}">${escapeHtml(r.status)}</span></div>
          <div class="jobSteps">${(r.steps || []).map((s) => `<span class="jobStep ${s.result.toLowerCase()}"${s.note ? ` title="${escapeHtml(s.note)}"` : ""}>${s.result === "OK" ? "✓" : s.result === "SKIP" ? "−" : "✗"} ${escapeHtml(s.name)}</span>`).join("")}</div>
        </div>`).join("")}`;
  }
  modal.hidden = false;
  card.querySelector(".popClose").onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
}

initTheme();
initLang();
initJobStatus();
loadData().catch((error) => {
  document.body.innerHTML = `<main><div class="empty">ダッシュボードデータを読み込めませんでした。${escapeHtml(error.message)}</div></main>`;
});
