import type { Bi } from "@/components/LanguageProvider";

export const COPY = {
  brand:    { en: "TOKEN.CIV", zh: "TOKEN.CIV" },
  brandSub: { en: "an operating-system reading", zh: "一次操作系统级阅读" },

  navLinks: [
    { id: "hero",       label: { en: "00 / OPEN",        zh: "00 / 开场" } },
    { id: "info",       label: { en: "01 / INFO TOKEN",  zh: "01 / 信息 token" } },
    { id: "value",      label: { en: "02 / VALUE TOKEN", zh: "02 / 价值 token" } },
    { id: "converge",   label: { en: "03 / CONVERGE",    zh: "03 / 融合" } },
    { id: "matrix",     label: { en: "04 / EVERYTHING",  zh: "04 / 万物" } },
    { id: "ai-econ",    label: { en: "05 / AI ECON",     zh: "05 / AI 经济" } },
    { id: "bottle",     label: { en: "06 / LIMITS",      zh: "06 / 瓶颈" } },
    { id: "civ",        label: { en: "07 / CIVILIZATION",zh: "07 / 文明" } },
    { id: "closing",    label: { en: "08 / CODA",        zh: "08 / 终章" } },
  ] as { id: string; label: Bi }[],

  // Opening / Hero
  hero: {
    eyebrow: { en: "00 / OPENING SEQUENCE",          zh: "00 / 开场序列" },
    titleA:  { en: "Civilization",                   zh: "文明" },
    titleB:  { en: "runs on",                        zh: "运行在" },
    titleC:  { en: "tokens.",                        zh: "token 之上。" },
    sub: {
      en: "One word, two technologies, one substrate. The token at the bottom of a Transformer and the token at the bottom of a smart contract are not analogies — they are the same architectural move, made twice, by two different fields, within five years of each other.",
      zh: "同一个词,两种技术,同一种底层。Transformer 之底与智能合约之底,那两种 token 不是比喻——它们是同一个架构动作,被两个不同领域,在彼此五年内,各做了一次。",
    },
    note: {
      en: "Read top-to-bottom. The thesis only assembles itself by the end.",
      zh: "请自上而下阅读。论点要到最后才会拼合完整。",
    },
    scrollCue: { en: "ENTER THE ABSTRACTION", zh: "进入抽象层" },
  },

  heroStatsTag: { en: "BASELINE · INFO ↔ VALUE", zh: "基线 · 信息 ↔ 价值" },

  // SECTION 1
  info: {
    eyebrow: { en: "01 / TOKEN AS INFORMATION", zh: "01 / token 作为信息" },
    titleA:  { en: "AI thinks in ",              zh: "AI 以 " },
    titleAcc:{ en: "tokens",                     zh: "token" },
    titleB:  { en: ".",                          zh: " 思考。" },
    sub: {
      en: "Strip the chat UI and the personality away from a language model and what's left is one operation: given N discrete symbols, predict the (N+1)th. Everything called 'reasoning' falls out of doing this at sufficient scale.",
      zh: "把对话界面与人格剥光,剩下的只有一个操作:给定 N 个离散符号,预测第 N+1 个。一切称为'推理'的能力,都从把它做大开始涌现。",
    },
    pipelineHead: { en: "PIPELINE · TEXT → INTELLIGENCE", zh: "管线 · 文本 → 智能" },
    docHead:      { en: "ANATOMY",                          zh: "解剖" },
    thesisHead:   { en: "BOTTOM LINE",                     zh: "底线" },
    thesis: {
      en: "An LLM is a token-prediction machine. Reasoning emerges as a side effect.",
      zh: "LLM 是一台 token 预测机器。推理,是它的副产品。",
    },
  },

  // SECTION 2
  value: {
    eyebrow: { en: "02 / TOKEN AS VALUE", zh: "02 / token 作为价值" },
    titleA:  { en: "Markets think in ",   zh: "市场以 " },
    titleAcc:{ en: "tokens",              zh: "token" },
    titleB:  { en: ".",                   zh: " 运转。" },
    sub: {
      en: "A token here is the inverse of the AI token. Instead of compressing meaning into a discrete symbol, it lifts ownership into a discrete symbol. The symbol carries rules: who can hold it, how it transfers, what it does when it moves. Money learned to compute.",
      zh: "这里的 token,是 AI token 的镜像。不是把意义压缩成离散符号,而是把所有权抬到离散符号。符号自带规则:谁可持有、如何转移、移动时做什么。货币,学会了计算。",
    },
    pipelineHead: { en: "PIPELINE · ASSET → PROGRAMMABLE VALUE", zh: "管线 · 资产 → 可编程价值" },
    docHead:      { en: "ANATOMY",                                zh: "解剖" },
    thesisHead:   { en: "BOTTOM LINE",                            zh: "底线" },
    thesis: {
      en: "Finance is no longer a network of institutions. It is a network of contracts. The contract is the bank.",
      zh: "金融,不再是机构的网络;它是合约的网络。合约,就是银行。",
    },
  },

  // SECTION 3
  conv: {
    eyebrow: { en: "03 / THE CONVERGENCE", zh: "03 / 融合" },
    titleA:  { en: "Two tokens, ",         zh: "两种 token," },
    titleAcc:{ en: "one substrate",        zh: "同一底层" },
    titleB:  { en: ".",                    zh: "。" },
    sub: {
      en: "AI compresses meaning into tokens. Blockchain lifts ownership into tokens. Place them side by side and the words map almost perfectly: embedding ↔ liquidity, attention ↔ market, prediction ↔ pricing. Civilization is discovering one substrate from two directions at once.",
      zh: "AI 把意义压缩为 token,区块链把所有权抬为 token。并排放在一起,词与词几乎对得整整齐齐:嵌入 ↔ 流动性、注意力 ↔ 市场、预测 ↔ 定价。文明正在从两个方向,同时发现同一种底层。",
    },
    pairsHead:    { en: "ISOMORPHISMS",            zh: "同构对" },
    outcomesHead: { en: "EMERGENT PHENOMENA",       zh: "涌现现象" },
  },

  // SECTION 4
  matrix: {
    eyebrow: { en: "04 / TOKENIZATION OF EVERYTHING", zh: "04 / 万物 token 化" },
    titleA:  { en: "From institutions to ",            zh: "从机构," },
    titleAcc:{ en: "protocols",                        zh: "走向协议" },
    titleB:  { en: ".",                                zh: "。" },
    sub: {
      en: "Fifteen domains, ordered roughly by market size. Most are 90%+ digital but <1% tokenized — the gap is where the next decade happens. The 'difficulty' column is where the regulators and the engineers live.",
      zh: "十五个领域,大致按市场规模排列。多数已数字化 90%+,但 token 化 <1%——之间的差距,就是下一个十年发生之处。'难度'一列,是监管与工程师的栖息地。",
    },
    cols: {
      domain:     { en: "DOMAIN",            zh: "领域" },
      market:     { en: "MARKET",            zh: "规模" },
      digital:    { en: "DIGITAL %",         zh: "数字化 %" },
      tokenized:  { en: "TOKENIZED %",       zh: "Token 化 %" },
      difficulty: { en: "DIFFICULTY",        zh: "难度" },
      network:    { en: "NETWORK",           zh: "网络效应" },
      notes:      { en: "NOTES",             zh: "备注" },
    },
    doctrine: {
      en: "Each row is an industry deciding whether to upload itself.",
      zh: "每一行,都是一个产业,在决定是否要把自己上传。",
    },
  },

  // SECTION 5
  aiEcon: {
    eyebrow: { en: "05 / THE AI TOKEN ECONOMY", zh: "05 / AI 的 token 经济" },
    titleA:  { en: "AI is ",                    zh: "AI 已经是 " },
    titleAcc:{ en: "a token economy",           zh: "一台 token 经济" },
    titleB:  { en: ".",                         zh: "。" },
    sub: {
      en: "Inputs: electricity, GPUs, training data. Output: tokens — priced, billed, settled at the millionth. Every product built on an LLM is, by definition, a node in a token economy. The numbers below are early; the curve is not.",
      zh: "投入:电力、GPU、训练数据;产出:token——按百万计价、计费、结算。每一个建在 LLM 上的产品,本质上都是 token 经济的一个节点。下面的数字仍年轻,曲线已经不年轻。",
    },
    pipelineHead: { en: "ELECTRON → TOKEN → INTELLIGENCE → COORDINATION", zh: "电子 → token → 智能 → 协调" },
    metricsHead:  { en: "PRICING & FLOW · INDICATIVE",                     zh: "定价与流量 · 示意" },
  },

  // SECTION 6
  bottle: {
    eyebrow: { en: "06 / WHY CIVILIZATION DOESN'T TOKENIZE OVERNIGHT", zh: "06 / 为何文明无法一夜之间 token 化" },
    titleA:  { en: "Twelve places the migration ",    zh: "十二个" },
    titleAcc:{ en: "stalls",                          zh: "卡壳之处" },
    titleB:  { en: ".",                               zh: "。" },
    sub: {
      en: "Each one is solvable in isolation. The hard problem is solving all twelve before the financial and informational systems they constrain are demanded to act at machine speed.",
      zh: "任何一项,孤立来看皆可解。难题在于:在它们所约束的金融与信息系统被要求以机器速度运转之前,把十二项一起解决。",
    },
    warnTag:  { en: "CAUTION · SYSTEM LIMITS", zh: "警示 · 系统极限" },
    warnBody: {
      en: "The list below is not a counter-argument. It is the load-bearing surface the migration runs across.",
      zh: "下表不是反驳。它是这场迁移所必须经过的承重面。",
    },
  },

  // SECTION 7
  civ: {
    eyebrow: { en: "07 / TOKEN CIVILIZATION", zh: "07 / Token 文明" },
    titleA:  { en: "From matter, to energy, to information, to ", zh: "从物质,到能量,到信息,再到 " },
    titleAcc:{ en: "tokens",                  zh: "token" },
    titleB:  { en: ".",                       zh: "。" },
    sub: {
      en: "Each civilizational stage is named after what it learned to process. Industrial processed matter. Electrical processed energy. Informational processed bits. The next stage — visible in outline now — processes value, information, and coordination through one programmable substrate.",
      zh: "每一阶段的文明,以其学会处理之物命名。工业处理物质,电气处理能量,信息处理比特。如今轮廓初现的下一阶段,通过同一种可编程的底层,处理价值、信息与协调。",
    },
    thesisTag:  { en: "THESIS",          zh: "总论" },
    thesisHead: { en: "Civilization compiles to tokens.", zh: "文明,被编译为 token。" },
  },

  // Closing
  close: {
    eyebrow: { en: "08 / CODA", zh: "08 / 终章" },
    titleA:  { en: "Civilization runs on ", zh: "文明运行在 " },
    titleAcc:{ en: "tokens",                zh: "token" },
    titleB:  { en: ".",                     zh: " 之上。" },
    lines: [
      { a: { en: "AI processes informational tokens.",  zh: "AI 处理信息 token。" } },
      { a: { en: "Markets process financial tokens.",    zh: "市场处理金融 token。" } },
      { a: { en: "Future civilization may process reality itself through programmable tokens.", zh: "未来文明,或将通过可编程 token,处理现实本身。" } },
    ] as { a: Bi }[],
    body: {
      en: "Tokens are not a destination. They are an abstraction that civilization has fallen into twice — in compute and in capital — and from which there is no obvious way back. The architecture chooses itself.",
      zh: "token 并非终点。它是文明先后在两次中跌入的同一种抽象——一次在计算,一次在资本——而退路并不明显。架构,自行选择了自己。",
    },
    quote: {
      en: "Civilization compiles to tokens.",
      zh: "文明,被编译为 token。",
    },
    foot: { en: "Public sources · Vaswani 2017 · Buterin 2013 · Nakamoto 2008 · Epoch AI · Visa Onchain · DefiLlama", zh: "公开来源 · Vaswani 2017 · Buterin 2013 · 中本聪 2008 · Epoch AI · Visa 链上 · DefiLlama" },
  },

  sourcesEyebrow: { en: "SOURCES & FURTHER READING", zh: "来源与延伸阅读" },
  sourcesSub: {
    en: "Foundational papers and ongoing data sources behind every number on this page.",
    zh: "本页每个数字背后的奠基论文与持续数据源。",
  },
};
