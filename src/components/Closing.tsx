"use client";

import { motion } from "framer-motion";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

export default function Closing() {
  const { lang } = useLang();
  return (
    <section id="closing" className="relative min-h-screen flex items-center justify-center py-32 px-5 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <motion.div
            key={r}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 1.5 + r * 0.6], opacity: [0.45, 0] }}
            transition={{ duration: 8, delay: r * 0.8, repeat: Infinity, ease: "easeOut" }}
            viewport={{ once: false }}
            className="absolute rounded-full border"
            style={{
              width: `${280 + r * 100}px`,
              height: `${280 + r * 100}px`,
              borderColor: r % 2 === 0 ? "rgba(31,201,119,0.2)" : "rgba(53,147,255,0.2)",
            }}
          />
        ))}
        <div className="absolute w-72 h-72 rounded-full blur-3xl opacity-40 glow-pulse"
             style={{ background: "radial-gradient(circle, #7a56ff 0%, transparent 70%)" }} />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-mono text-[10px] tracking-widestest text-line mb-8"
        >
          {T(COPY.close.eyebrow, lang)}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-bone"
        >
          {T(COPY.close.titleA, lang)}
          <span className="text-violet-glow">{T(COPY.close.titleAcc, lang)}</span>
          {T(COPY.close.titleB, lang)}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 space-y-2 font-display text-lg md:text-xl text-ash"
        >
          {COPY.close.lines.map((l, i) => (
            <div key={i} className="leading-snug">{T(l.a, lang)}</div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 max-w-2xl mx-auto text-base text-ash/75 leading-relaxed"
        >
          {T(COPY.close.body, lang)}
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 1.2 }}
          className="mt-14 panel panel-violet p-8 max-w-2xl mx-auto"
        >
          <div className="font-display text-xl md:text-2xl text-violet-glow leading-snug">
            “{COPY.close.quote.en}”
          </div>
          <div className="text-base text-ash/85 mt-3" style={{ fontFamily: "var(--font-han)" }}>
            “{COPY.close.quote.zh}”
          </div>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 font-mono text-[10px] tracking-widestest text-line"
        >
          {T(COPY.close.foot, lang)}
        </motion.div>

        <div id="psyverse-sovereign-funnel" className="mt-14 text-left rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70 mb-2">
            {lang === "zh" ? "主权数字底座" : "Sovereign Infrastructure"}
          </div>
          <h3 className="text-xl md:text-2xl font-semibold mb-2 text-bone">
            {lang === "zh" ? "别再让 12% 平台抽成吞噬你的现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h3>
          <p className="text-sm text-ash/80 leading-relaxed mb-5">
            {lang === "zh"
              ? "别再让 12% 平台抽成吞噬你的现金流：经过 29 天 180 轮实测 131 款在线工具，所以我们将 131 个 MCP/x402 接口、129 套自托管源码包（$59 对比 $2,651 立省 $2,592）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。"
              : "After 29 days testing 131 live tools across 180 runs, we open-sourced all 131 MCP/x402 APIs and bundled 129 self-hosted kits ($59 vs $2,651 — save $2,592) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours."}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=token-civilization&sku=master#checkout" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.04] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70">{lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}</div>
              <div className="text-sm md:text-base font-semibold mt-1 text-bone">{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=token-civilization&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.04] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70">{lang === "zh" ? "生产源码合辑 · $59 对比 $2,651" : "PRODUCTION BUNDLE · $59 VS $2,651"}</div>
              <div className="text-sm md:text-base font-semibold mt-1 text-bone">{lang === "zh" ? "Sovereign AI Hub（131 工具 · 129 源码包）→" : "Sovereign AI Hub (131 Tools · 129 Kits) →"}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-ash/75">
            <a href="https://sovereign-ai.psyverse.fun/?src=token-civilization" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "Sovereign AI Hub（131 工具）↗" : "Sovereign AI Hub (131 APIs) ↗"}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=token-civilization" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=token-civilization&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">$9 Top-5 Starter Pack →</a>
            <a href="https://psyverse.fun/payment?src=token-civilization" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}</a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-6 flex items-center justify-center gap-4 font-mono text-[10px] tracking-widerer text-line flex-wrap"
        >
          <a href="https://psyverse.fun" className="hover:text-bone transition-colors">psyverse.fun</a>
          <span>·</span>
          <a href="https://psyverse.fun/atlas.html" className="hover:text-bone transition-colors">atlas</a>
          <span>·</span>
          <a href="https://electric-civilization.psyverse.fun" className="hover:text-info-glow transition-colors">electric-civilization (companion)</a>
        </motion.div>
      </div>
    </section>
  );
}
