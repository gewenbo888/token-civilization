"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { AI_ECON } from "@/content/data";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

const PIPELINE = [
  { label: { en: "Electron",      zh: "电子" } },
  { label: { en: "Token (output)",zh: "Token (输出)" } },
  { label: { en: "Intelligence",  zh: "智能" } },
  { label: { en: "Coordination",  zh: "协调" } },
];

export default function AIEcon() {
  const { lang } = useLang();
  return (
    <section id="ai-econ" className="relative py-28 px-5">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          tone="info"
          eyebrow={T(COPY.aiEcon.eyebrow, lang)}
          title={
            <>
              {T(COPY.aiEcon.titleA, lang)}
              <span className="text-info-glow">{T(COPY.aiEcon.titleAcc, lang)}</span>
              {T(COPY.aiEcon.titleB, lang)}
            </>
          }
          sub={T(COPY.aiEcon.sub, lang)}
        />

        {/* macro pipeline */}
        <div className="panel panel-info corner-info relative p-6 mb-8">
          <div className="font-mono text-[10px] tracking-widerer text-line mb-5">{T(COPY.aiEcon.pipelineHead, lang)}</div>
          <div className="flex flex-wrap items-center gap-3">
            {PIPELINE.map((p, i) => (
              <div key={i} className="flex items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.18 }}
                  className="px-4 py-2 border border-line bg-info-500/10 font-display text-lg text-info-glow"
                >
                  {T(p.label, lang)}
                </motion.div>
                {i < PIPELINE.length - 1 && <span className="text-info-glow text-xl blip">→</span>}
              </div>
            ))}
          </div>
        </div>

        {/* metrics grid */}
        <div className="font-mono text-[10px] tracking-widerer text-line mb-3">{T(COPY.aiEcon.metricsHead, lang)}</div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {AI_ECON.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="panel panel-info p-4"
            >
              <div className="font-mono text-[10px] tracking-widerer text-line leading-snug min-h-[28px]">{T(m.metric, lang)}</div>
              <div className="font-display text-2xl text-info-glow num mt-2 leading-tight">{m.value}</div>
              <div className="font-mono text-[10px] text-ash/55 mt-2">{T(m.note, lang)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
