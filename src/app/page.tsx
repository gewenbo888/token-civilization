"use client";

import dynamic from "next/dynamic";
import { LanguageProvider } from "@/components/LanguageProvider";
import Nav from "@/components/Nav";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import TokenSection from "@/components/TokenSection";
import Convergence from "@/components/Convergence";
import TokenMatrix from "@/components/TokenMatrix";
import AIEcon from "@/components/AIEcon";
import Bottlenecks from "@/components/Bottlenecks";
import CivStages from "@/components/CivStages";
import Sources from "@/components/Sources";
import Closing from "@/components/Closing";
import { INFO_PIPELINE, INFO_CARDS, VALUE_PIPELINE, VALUE_CARDS } from "@/content/data";
import { COPY } from "@/content/copy";

const Background = dynamic(() => import("@/components/Background"), { ssr: false });

export default function Page() {
  return (
    <LanguageProvider>
      <Background />
      <Nav />
      <main className="relative">
        <Hero />
        <Ticker />

        <TokenSection
          id="info"
          tone="info"
          copy={COPY.info}
          pipeline={INFO_PIPELINE}
          cards={INFO_CARDS}
        />
        <TokenSection
          id="value"
          tone="value"
          copy={COPY.value}
          pipeline={VALUE_PIPELINE}
          cards={VALUE_CARDS}
        />
        <Convergence />
        <TokenMatrix />
        <AIEcon />
        <Bottlenecks />
        <CivStages />
        <Sources />
        <Closing />
      </main>
    </LanguageProvider>
  );
}
