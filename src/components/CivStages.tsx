"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { CIVS } from "@/content/data";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

export default function CivStages() {
  const { lang } = useLang();
  return (
    <section id="civ" className="relative py-28 px-5">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          tone="value"
          eyebrow={T(COPY.civ.eyebrow, lang)}
          title={
            <>
              {T(COPY.civ.titleA, lang)}
              <span className="text-value-glow">{T(COPY.civ.titleAcc, lang)}</span>
              {T(COPY.civ.titleB, lang)}
            </>
          }
          sub={T(COPY.civ.sub, lang)}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {CIVS.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="panel p-5 relative border-l-2"
              style={{ borderLeftColor: c.color }}
            >
              <div className="font-mono text-[10px] text-line">{T(c.era, lang)}</div>
              <div className="font-display text-2xl mt-1 leading-tight" style={{ color: c.color }}>
                {T(c.stage, lang)}
              </div>
              <div className="mt-4">
                <div className="font-mono text-[10px] text-line tracking-widerer">PROCESSES</div>
                <div className="font-display text-base text-bone mt-1">{T(c.processes, lang)}</div>
              </div>
              {i === CIVS.length - 1 && (
                <span className="absolute top-2 right-2 font-mono text-[9px] text-violet-glow tracking-widerer blip">
                  CURRENT
                </span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="panel panel-violet p-8 text-center"
        >
          <div className="font-mono text-[10px] tracking-widestest text-line mb-3">{T(COPY.civ.thesisTag, lang)}</div>
          <div className="font-display text-3xl md:text-5xl text-violet-glow leading-tight">
            {T(COPY.civ.thesisHead, lang)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
