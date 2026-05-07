"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { EMOTIONS } from "@/data/emotions";
import { QUOTES } from "@/data/quotes";
import QuoteCard from "@/components/QuoteCard";

export default function EmotionsPage() {
  const { lang } = useApp();
  const [active, setActive] = useState<string | null>("joy");
  const e = EMOTIONS.find((x) => x.id === active) ?? EMOTIONS[0];
  const eQuotes = e.quoteIds.map((id) => QUOTES.find((q) => q.id === id)!).filter(Boolean);

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "I · The Hall of Emotions", zh: "I · 情感大厅" }}
        title={{ en: "Twelve feelings, with their etymology and their cure.", zh: "十二种感受——附其词源与解药。" }}
        blurb={{
          en: "Click any orb. Each emotion is a small room you can enter and leave whenever you want.",
          zh: "点开任一光球。每一种情感——都是一间你可随时进出的小屋。",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 grid lg:grid-cols-[320px_1fr] gap-10">
        {/* Orbs */}
        <div className="grid grid-cols-3 lg:grid-cols-2 gap-3 content-start">
          {EMOTIONS.map((em) => {
            const isActive = em.id === active;
            return (
              <button
                key={em.id}
                onClick={() => setActive(em.id)}
                className={`group relative aspect-square flex items-end justify-start p-3 rounded-full overflow-hidden border ${
                  isActive ? "border-[var(--ember)]" : "border-[var(--rule)]"
                } hover:scale-[1.02] transition-transform`}
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${em.hue}55 0%, transparent 65%)`,
                }}
              >
                <span className="absolute inset-0 rounded-full opacity-30 blur-xl" style={{ background: em.hue }} />
                <span className="relative font-display text-sm md:text-base text-left leading-tight">
                  {t(em.name, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-baseline gap-4">
              <span className="w-3 h-3 rounded-full" style={{ background: e.hue }} />
              <h2 className="font-display text-4xl md:text-5xl">{t(e.name, lang)}</h2>
            </div>

            <Block title={lang === "zh" ? "词源" : "Etymology"}>{t(e.etymology, lang)}</Block>
            <Block title={lang === "zh" ? "脑神经" : "What the body does"}>{t(e.neuro, lang)}</Block>
            <Block title={lang === "zh" ? "艺术与音乐" : "Art & music"}>{t(e.art, lang)}</Block>
            <Block title={lang === "zh" ? "如何对待它" : "How to meet it"}>{t(e.cope, lang)}</Block>

            <div className="border-l-2 pl-5 py-2" style={{ borderColor: e.hue }}>
              <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ink-soft)] mb-1">
                {lang === "zh" ? "省思题" : "Journal prompt"}
              </div>
              <div className="font-display text-xl md:text-2xl leading-snug">{t(e.prompt, lang)}</div>
            </div>

            {eQuotes.length > 0 && (
              <div className="grid md:grid-cols-2 gap-4 pt-4">
                {eQuotes.map((q) => (
                  <QuoteCard key={q.id} q={q} dense />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-2">{title}</div>
      <p className="font-display text-lg md:text-xl leading-relaxed text-[var(--ink)]">{children}</p>
    </div>
  );
}
