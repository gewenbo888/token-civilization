"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { TOKENIZATION_MATRIX } from "@/content/data";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

export default function TokenMatrix() {
  const { lang } = useLang();
  return (
    <section id="matrix" className="relative py-28 px-5">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          tone="value"
          eyebrow={T(COPY.matrix.eyebrow, lang)}
          title={
            <>
              {T(COPY.matrix.titleA, lang)}
              <span className="text-value-glow">{T(COPY.matrix.titleAcc, lang)}</span>
              {T(COPY.matrix.titleB, lang)}
            </>
          }
          sub={T(COPY.matrix.sub, lang)}
        />

        <div className="panel overflow-hidden">
          <div className="hidden md:grid grid-cols-24 gap-2 px-4 py-2 border-b border-line font-mono text-[10px] tracking-widerer text-line"
               style={{ gridTemplateColumns: "repeat(24, minmax(0,1fr))" }}>
            <div className="col-span-5">{T(COPY.matrix.cols.domain, lang)}</div>
            <div className="col-span-3 text-right">{T(COPY.matrix.cols.market, lang)}</div>
            <div className="col-span-2 text-right">{T(COPY.matrix.cols.digital, lang)}</div>
            <div className="col-span-2 text-right">{T(COPY.matrix.cols.tokenized, lang)}</div>
            <div className="col-span-3 text-right">{T(COPY.matrix.cols.difficulty, lang)}</div>
            <div className="col-span-2 text-right">{T(COPY.matrix.cols.network, lang)}</div>
            <div className="col-span-7">{T(COPY.matrix.cols.notes, lang)}</div>
          </div>

          {TOKENIZATION_MATRIX.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.025 }}
              className="grid md:grid-cols-24 gap-2 px-4 py-3 border-b border-line/40 last:border-0 hover:bg-line/15 transition-colors"
              style={{ gridTemplateColumns: "repeat(24, minmax(0,1fr))" }}
            >
              <div className="col-span-5 font-display text-base text-bone">{T(r.domain, lang)}</div>
              <div className="col-span-3 text-right font-mono text-xs num text-ash">{T(r.market, lang)}</div>
              <div className="col-span-2 text-right">
                <Bar v={r.digital} color="#3593ff" />
              </div>
              <div className="col-span-2 text-right">
                <Bar v={r.tokenized * 4} color="#1fc977" labelV={r.tokenized} />
              </div>
              <div className="col-span-3 text-right">
                <Bar v={r.difficulty} color={r.difficulty > 70 ? "#ff4d6a" : r.difficulty > 40 ? "#ffb13b" : "#3593ff"} />
              </div>
              <div className="col-span-2 text-right">
                <Bar v={r.network} color="#9b80ff" />
              </div>
              <div className="col-span-7 text-xs text-ash/70 leading-snug">{T(r.notes, lang)}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 panel panel-value p-4 text-center">
          <div className="font-display text-base md:text-lg text-value-glow leading-snug">
            “{T(COPY.matrix.doctrine, lang)}”
          </div>
        </div>
      </div>
    </section>
  );
}

function Bar({ v, color, labelV }: { v: number; color: string; labelV?: number }) {
  return (
    <div className="inline-flex items-center justify-end gap-2 w-full">
      <div className="h-1.5 bg-line/40 flex-1 min-w-[40px] max-w-[120px] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(100, v)}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ background: color }}
          className="h-full"
        />
      </div>
      <span className="font-mono text-[10px] num text-ash/75 w-8 text-right">{labelV !== undefined ? labelV : v}</span>
    </div>
  );
}
