"use client";

import { useApp, t } from "@/contexts/Providers";
import type { Quote } from "@/data/quotes";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { lsGet, lsSet } from "@/lib/storage";

const FAV_KEY = "thl.favorites";

export default function QuoteCard({ q, dense = false }: { q: Quote; dense?: boolean }) {
  const { lang } = useApp();
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const list = lsGet<string[]>(FAV_KEY, []);
    setFav(list.includes(q.id));
  }, [q.id]);

  const toggleFav = () => {
    const list = lsGet<string[]>(FAV_KEY, []);
    const next = list.includes(q.id) ? list.filter((x) => x !== q.id) : [...list, q.id];
    lsSet(FAV_KEY, next);
    setFav(next.includes(q.id));
  };

  return (
    <motion.figure
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`relative border border-[var(--rule)] ${dense ? "p-5" : "p-6 md:p-8"} bg-[var(--bg-alt)]/30 hover:bg-[var(--bg-alt)]/60 transition-colors`}
    >
      <span className="absolute top-2 left-3 font-display text-3xl text-[var(--ember)] opacity-40 leading-none select-none">"</span>
      <blockquote className={`${dense ? "text-base md:text-lg" : "text-lg md:text-xl"} leading-relaxed pl-3`}>
        {t(q.text, lang)}
      </blockquote>
      <figcaption className="mt-4 pl-3 flex items-center justify-between gap-3">
        <div className="font-body text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)]">
          — {t(q.authorName, lang)}
        </div>
        <button
          onClick={toggleFav}
          aria-label="favorite"
          className={`text-sm transition-colors ${fav ? "text-[var(--ember)]" : "text-[var(--ink-soft)] hover:text-[var(--ember)]"}`}
        >
          {fav ? "★" : "☆"}
        </button>
      </figcaption>
    </motion.figure>
  );
}
