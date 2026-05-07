"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import QuoteCard from "@/components/QuoteCard";
import { QUOTES } from "@/data/quotes";
import { THEMES, ERAS } from "@/data/themes";
import { THINKERS } from "@/data/thinkers";

export default function WisdomPage() {
  const { lang } = useApp();
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState<string>("all");
  const [era, setEra] = useState<string>("all");
  const [randomKey, setRandomKey] = useState(0);

  const filtered = useMemo(() => {
    return QUOTES.filter((q) => {
      if (theme !== "all" && !q.themeIds.includes(theme)) return false;
      if (era !== "all" && q.eraId !== era) return false;
      if (search) {
        const s = search.toLowerCase();
        const en = q.text.en.toLowerCase();
        const zh = q.text.zh;
        const auth = q.authorName.en.toLowerCase() + q.authorName.zh;
        if (!en.includes(s) && !zh.includes(search) && !auth.includes(s)) return false;
      }
      return true;
    });
  }, [search, theme, era]);

  const random = useMemo(() => {
    if (filtered.length === 0) return null;
    return filtered[Math.floor(Math.random() * filtered.length)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [randomKey, filtered.length, theme, era]);

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "II · The Wisdom Archives", zh: "II · 智慧档案" }}
        title={{ en: "What others have said about being alive.", zh: "他人——曾如何谈论『活着』。" }}
        blurb={{
          en: "Browse by theme, era, or thinker. Save what speaks to you.",
          zh: "按主题、时代或思想家浏览——把对你说话的，收下。",
        }}
      />

      {/* Random reveal */}
      {random && (
        <div className="max-w-4xl mx-auto px-4 md:px-8 mb-12">
          <button
            onClick={() => setRandomKey((k) => k + 1)}
            className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3 hover:underline"
          >
            ↻ {lang === "zh" ? "随机一句" : "Random wisdom"}
          </button>
          <QuoteCard q={random} />
        </div>
      )}

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-10">
        <div className="grid md:grid-cols-3 gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "zh" ? "搜索…" : "Search quotes, authors…"}
            className="px-4 py-3 font-body text-sm bg-transparent"
          />
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="px-4 py-3 font-body text-sm bg-[var(--bg)] border border-[var(--rule)]"
          >
            <option value="all">{lang === "zh" ? "所有主题" : "All themes"}</option>
            {THEMES.map((th) => (
              <option key={th.id} value={th.id}>
                {t(th.name, lang)}
              </option>
            ))}
          </select>
          <select
            value={era}
            onChange={(e) => setEra(e.target.value)}
            className="px-4 py-3 font-body text-sm bg-[var(--bg)] border border-[var(--rule)]"
          >
            <option value="all">{lang === "zh" ? "所有时代" : "All eras"}</option>
            {ERAS.map((er) => (
              <option key={er.id} value={er.id}>
                {t(er.name, lang)}
              </option>
            ))}
          </select>
        </div>
        <div className="font-body text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] mt-4">
          {filtered.length} {lang === "zh" ? "条结果" : filtered.length === 1 ? "result" : "results"}
        </div>
      </div>

      {/* Quotes grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-6">
        {filtered.map((q) => (
          <QuoteCard key={q.id} q={q} />
        ))}
      </div>

      {/* Thinkers */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-24 md:mt-32">
        <div className="mb-10">
          <div className="font-body text-[10px] tracking-[0.32em] uppercase text-[var(--ember)] mb-3">
            {lang === "zh" ? "思想家" : "The Thinkers"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl">
            {lang === "zh" ? "三十张写过的脸。" : "Thirty faces who wrote it down."}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-px bg-[var(--rule)]">
          {THINKERS.map((th) => (
            <Link
              key={th.id}
              href={`/wisdom/${th.id}`}
              className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-5 flex flex-col items-start gap-2 min-h-[8rem]"
            >
              <div className="font-display text-3xl text-[var(--ember)]">{th.glyph}</div>
              <div className="font-display text-base leading-tight">{t(th.name, lang)}</div>
              <div className="font-body text-[10px] tracking-wider uppercase text-[var(--ink-soft)]">
                {t(th.years, lang)}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
