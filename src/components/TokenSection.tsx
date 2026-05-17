"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { useLang, T } from "./LanguageProvider";
import type { Bi } from "./LanguageProvider";

type Tone = "info" | "value";

type Step = { id: string; label: Bi; metric: Bi };
type Card = { id: string; title: Bi; body: Bi };

export default function TokenSection({
  id, tone, copy, pipeline, cards,
}: {
  id: string;
  tone: Tone;
  copy: {
    eyebrow: Bi; titleA: Bi; titleAcc: Bi; titleB: Bi; sub: Bi;
    pipelineHead: Bi; docHead: Bi; thesisHead: Bi; thesis: Bi;
  };
  pipeline: Step[];
  cards: Card[];
}) {
  const { lang } = useLang();
  const accentClass = tone === "info" ? "text-info-glow" : "text-value-glow";
  const cornerClass = tone === "info" ? "corner-info" : "corner-value";
  const dotColor    = tone === "info" ? "#3593ff"      : "#1fc977";

  return (
    <section id={id} className="relative py-28 px-5">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          tone={tone}
          eyebrow={T(copy.eyebrow, lang)}
          title={
            <>
              {T(copy.titleA, lang)}
              <span className={accentClass}>{T(copy.titleAcc, lang)}</span>
              {T(copy.titleB, lang)}
            </>
          }
          sub={T(copy.sub, lang)}
        />

        {/* pipeline */}
        <div className={`panel relative ${cornerClass} p-6 mb-10`}>
          <div className="font-mono text-[10px] tracking-widerer text-line mb-5">
            {T(copy.pipelineHead, lang)}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 relative">
            {pipeline.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <div className="panel-tight p-3 h-full">
                  <div className="font-mono text-[10px] text-line">[{String(i).padStart(2, "0")}]</div>
                  <div className={`font-display text-base ${accentClass} leading-tight mt-0.5`}>{T(s.label, lang)}</div>
                  <div className="font-mono text-[10px] text-ash/65 mt-1 leading-snug">{T(s.metric, lang)}</div>
                </div>
                {i < pipeline.length - 1 && (
                  <div className="hidden lg:flex absolute right-[-10px] top-1/2 -translate-y-1/2 z-10 text-lg blip" style={{ color: dotColor }}>▶</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* doc cards */}
        <div className="font-mono text-[10px] tracking-widerer text-line mb-3">
          {T(copy.docHead, lang)}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {cards.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`panel p-5 ${tone === "info" ? "panel-info" : "panel-value"}`}
            >
              <div className="font-mono text-[10px] tracking-widerer text-line mb-2">[{String(i + 1).padStart(2, "0")}]</div>
              <div className={`font-display text-xl text-bone leading-tight mb-3`}>{T(c.title, lang)}</div>
              <div className="text-sm text-ash/85 leading-relaxed">{T(c.body, lang)}</div>
            </motion.div>
          ))}
        </div>

        {/* thesis bar */}
        <div className={`panel ${tone === "info" ? "panel-info" : "panel-value"} p-6 text-center`}>
          <div className="font-mono text-[10px] tracking-widestest text-line mb-2">{T(copy.thesisHead, lang)}</div>
          <div className={`font-display text-2xl md:text-3xl ${accentClass} leading-snug`}>
            “{T(copy.thesis, lang)}”
          </div>
        </div>
      </div>
    </section>
  );
}
