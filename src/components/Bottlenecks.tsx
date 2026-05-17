"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import { BOTTLENECKS } from "@/content/data";
import { COPY } from "@/content/copy";
import { useLang, T } from "./LanguageProvider";

export default function Bottlenecks() {
  const { lang } = useLang();
  return (
    <section id="bottle" className="relative py-28 px-5">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          tone="red"
          eyebrow={T(COPY.bottle.eyebrow, lang)}
          title={
            <>
              {T(COPY.bottle.titleA, lang)}
              <span className="text-red-400">{T(COPY.bottle.titleAcc, lang)}</span>
              {T(COPY.bottle.titleB, lang)}
            </>
          }
          sub={T(COPY.bottle.sub, lang)}
        />

        <div className="panel-danger p-4 mb-8 flex items-start gap-3">
          <span className="font-mono text-[10px] tracking-widerer text-red-400 flex items-center gap-2 shrink-0 pt-0.5">
            <span className="inline-block w-2 h-2 bg-red-400 blip" />
            {T(COPY.bottle.warnTag, lang)}
          </span>
          <span className="text-sm text-ash/85 leading-snug">{T(COPY.bottle.warnBody, lang)}</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {BOTTLENECKS.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="panel-danger p-5"
            >
              <div className="flex items-baseline justify-between mb-2">
                <div className="font-mono text-[10px] text-red-400">[{String(i + 1).padStart(2, "0")}]</div>
                <div className="font-mono text-[10px] text-red-400/70">{T(b.risk, lang)}</div>
              </div>
              <div className="font-display text-xl text-bone leading-tight">{T(b.area, lang)}</div>
              <div className="text-sm text-ash/80 leading-snug mt-2">{T(b.body, lang)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
