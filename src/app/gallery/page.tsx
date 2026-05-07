"use client";

import { useState, useMemo } from "react";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { ACHIEVEMENTS } from "@/data/achievements";

const DOMAINS: { id: "all" | "science" | "art" | "philosophy" | "humanity"; label: { en: string; zh: string } }[] = [
  { id: "all",        label: { en: "All",          zh: "全部" } },
  { id: "science",    label: { en: "Science",      zh: "科学" } },
  { id: "art",        label: { en: "Art",          zh: "艺术" } },
  { id: "philosophy", label: { en: "Philosophy",   zh: "哲学" } },
  { id: "humanity",   label: { en: "Humanity",     zh: "人道" } },
];

const DOMAIN_COLOR: Record<string, string> = {
  science: "#446ba0",
  art: "#d35462",
  philosophy: "#c89a3a",
  humanity: "#5fa379",
};

export default function GalleryPage() {
  const { lang } = useApp();
  const [domain, setDomain] = useState<"all" | "science" | "art" | "philosophy" | "humanity">("all");

  const filtered = useMemo(() => {
    const list = domain === "all" ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.domain === domain);
    return [...list].sort((a, b) => a.year - b.year);
  }, [domain]);

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "VII · The Gallery of Achievement", zh: "VII · 成就馆" }}
        title={{ en: "Five thousand years of breakthroughs.", zh: "五千年的突破。" }}
        blurb={{
          en: "Drag the timeline. Click for the moment behind each one.",
          zh: "拖动时间线——点开每一个，看其背后那一刻。",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-8 flex flex-wrap gap-2 font-body text-xs uppercase tracking-wider">
        {DOMAINS.map((d) => (
          <button
            key={d.id}
            onClick={() => setDomain(d.id)}
            className={`px-3 py-1 border ${
              domain === d.id ? "border-[var(--ember)] text-[var(--ember)]" : "border-[var(--rule)]"
            } hover:border-[var(--ember)]`}
          >
            {t(d.label, lang)}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 overflow-x-auto no-scrollbar pb-24">
        <ol className="relative flex gap-6 min-w-max">
          {filtered.map((a) => (
            <li
              key={a.id}
              className="w-[300px] flex-shrink-0 border border-[var(--rule)] p-5 bg-[var(--bg-alt)]/30 hover:bg-[var(--bg-alt)]/60 transition-colors flex flex-col gap-3"
            >
              <div className="font-body text-[10px] tracking-[0.3em] uppercase" style={{ color: DOMAIN_COLOR[a.domain] }}>
                {a.year < 0 ? `${-a.year} ${lang === "zh" ? "公元前" : "BCE"}` : a.year}
                {" · "}
                {t(DOMAINS.find((d) => d.id === a.domain)!.label, lang)}
              </div>
              <h3 className="font-display text-xl leading-tight">{t(a.title, lang)}</h3>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(a.blurb, lang)}</p>
              <div className="mt-auto font-body text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
                {t(a.region, lang)}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
