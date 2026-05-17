"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { CONVERGENCE_PAIRS, CONVERGENCE_OUTCOMES } from "@/content/data";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

export default function Convergence() {
  const { lang } = useLang();
  return (
    <section id="converge" className="relative py-28 px-5">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          tone="violet"
          eyebrow={T(COPY.conv.eyebrow, lang)}
          title={
            <>
              {T(COPY.conv.titleA, lang)}
              <span className="text-violet-glow">{T(COPY.conv.titleAcc, lang)}</span>
              {T(COPY.conv.titleB, lang)}
            </>
          }
          sub={T(COPY.conv.sub, lang)}
        />

        {/* isomorphism table */}
        <div className="panel corner-violet relative p-6 mb-10">
          <div className="font-mono text-[10px] tracking-widerer text-line mb-5">
            {T(COPY.conv.pairsHead, lang)}
          </div>
          <div className="space-y-1.5">
            {CONVERGENCE_PAIRS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="grid grid-cols-11 gap-3 items-center py-2.5 border-b border-line/40 last:border-0"
              >
                <div className="col-span-5 text-right">
                  <span className="font-mono text-[10px] text-info">[INFO]</span>
                  <span className="ml-3 font-display text-base md:text-lg text-info-glow">{T(p.a, lang)}</span>
                </div>
                <div className="col-span-1 text-center text-violet-glow font-mono text-base blip">↔</div>
                <div className="col-span-5">
                  <span className="font-display text-base md:text-lg text-value-glow">{T(p.b, lang)}</span>
                  <span className="ml-3 font-mono text-[10px] text-value">[VALUE]</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* outcomes */}
        <div className="font-mono text-[10px] tracking-widerer text-line mb-3">
          {T(COPY.conv.outcomesHead, lang)}
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {CONVERGENCE_OUTCOMES.map((o, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="panel panel-violet p-5"
            >
              <div className="font-display text-xl text-bone leading-tight mb-3">{T(o.title, lang)}</div>
              <div className="text-sm text-ash/85 leading-relaxed">{T(o.body, lang)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
