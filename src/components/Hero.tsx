"use client";

import { motion } from "framer-motion";
import { HERO_STATS, OPENING } from "@/content/data";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";
import Counter from "./Counter";

function parseValue(v: string): { num: number; suffix?: string; prefix?: string; decimals: number } {
  const m = v.replace(/,/g, "").match(/^([^0-9~]*)([0-9.]+)(.*)$/);
  if (!m) return { num: 0, decimals: 0 };
  const prefix = (v.startsWith("~") ? "~" : "") + (m[1] || "");
  const num = parseFloat(m[2]);
  const decimals = m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const suffix = (m[3] || "").trim();
  return { num, prefix, suffix: suffix || undefined, decimals };
}

export default function Hero() {
  const { lang } = useLang();

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end pt-24 pb-16 px-5">
      <div className="absolute inset-x-0 top-0 h-screen grid-bg opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] w-full">
        {/* opening 3 acts */}
        <div className="grid lg:grid-cols-3 gap-4 mb-20">
          {OPENING.map((o, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.25 }}
              className={`panel p-5 ${i === 2 ? "panel-violet" : ""}`}
            >
              <div className="font-mono text-[10px] tracking-widestest text-line mb-3">{T(o.eyebrow, lang)}</div>
              <div className={`font-display text-2xl ${i === 2 ? "text-violet-glow" : "text-bone"} leading-tight`}>
                {T(o.title, lang)}
              </div>
              <div className="mt-3 text-sm text-ash/80 leading-snug">{T(o.body, lang)}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="font-mono text-[10px] tracking-widestest text-line mb-4"
        >
          {T(COPY.hero.eyebrow, lang)}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[13vw] md:text-[9vw] lg:text-[8rem] leading-[0.92] tracking-tight text-bone"
        >
          <span>{T(COPY.hero.titleA, lang)} </span>
          <span className="text-info-glow">{T(COPY.hero.titleB, lang)} </span>
          <span className="text-value-glow">{T(COPY.hero.titleC, lang)}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 max-w-3xl text-lg md:text-xl text-ash/85 leading-relaxed font-display"
        >
          {T(COPY.hero.sub, lang)}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-5 max-w-2xl text-sm text-ash/55 leading-relaxed italic"
        >
          {T(COPY.hero.note, lang)}
        </motion.p>

        {/* hero stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-14"
        >
          <div className="font-mono text-[10px] tracking-widerer text-line mb-3">
            {T(COPY.heroStatsTag, lang)}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {HERO_STATS.map((s, i) => {
              const p = parseValue(s.value);
              const tone = i % 3 === 0 ? "info" : i % 3 === 1 ? "value" : "violet";
              const colorClass = tone === "info" ? "corner-info text-info-glow" : tone === "value" ? "corner-value text-value-glow" : "corner-violet text-violet-glow";
              return (
                <div key={i} className={`panel relative p-4 ${colorClass.split(" ")[0]}`}>
                  <div className="font-mono text-[10px] tracking-widerer text-line mb-3 leading-snug">
                    {T(s.label, lang)}
                  </div>
                  <div className={`font-display text-3xl md:text-4xl ${colorClass.split(" ")[1]} leading-none`}>
                    <Counter to={p.num} prefix={p.prefix} suffix={p.suffix} decimals={p.decimals} />
                  </div>
                  <div className="mt-3 font-mono text-[10px] text-ash/55 leading-snug">{T(s.unit, lang)}</div>
                  <div className="mt-1 font-mono text-[9px] text-ash/40 leading-snug">{T(s.note, lang)}</div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.6 }}
          className="mt-16 flex items-center gap-3 font-mono text-[10px] tracking-widerer text-line"
        >
          <span className="w-12 h-px bg-line" />
          <span>{T(COPY.hero.scrollCue, lang)}</span>
        </motion.div>
      </div>
    </section>
  );
}
