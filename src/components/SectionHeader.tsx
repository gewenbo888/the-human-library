"use client";

import { useApp, t } from "@/contexts/Providers";
import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  blurb,
}: {
  eyebrow: { en: string; zh: string };
  title: { en: string; zh: string };
  blurb?: { en: string; zh: string };
}) {
  const { lang } = useApp();
  return (
    <header className="max-w-4xl mx-auto px-4 md:px-8 pt-14 md:pt-24 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="font-body text-[11px] tracking-[0.32em] uppercase text-[var(--ember)] mb-4">
          {t(eyebrow, lang)}
        </div>
        <h1 className="font-display text-4xl md:text-6xl leading-tight">
          {t(title, lang)}
        </h1>
        {blurb && (
          <p className="font-body text-[var(--ink-soft)] mt-5 max-w-2xl text-base md:text-lg leading-relaxed">
            {t(blurb, lang)}
          </p>
        )}
        <div className="dotted-rule mt-8" />
      </motion.div>
    </header>
  );
}
