"use client";

import { useEffect, useMemo, useState } from "react";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { PROMPTS } from "@/data/prompts";
import { lsGet, lsSet } from "@/lib/storage";

const KEY = "thl.journal";

export default function QuestionsPage() {
  const { lang } = useApp();
  const [idx, setIdx] = useState<number>(0);
  const [entries, setEntries] = useState<Record<number, string>>({});

  useEffect(() => {
    setEntries(lsGet<Record<number, string>>(KEY, {}));
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
    );
    setIdx((dayOfYear - 1) % PROMPTS.length);
  }, []);

  const p = PROMPTS[idx];

  const onChange = (v: string) => {
    setEntries((prev) => {
      const next = { ...prev, [p.id]: v };
      lsSet(KEY, next);
      return next;
    });
  };

  const written = useMemo(
    () => Object.values(entries).filter((x) => x && x.trim().length > 0).length,
    [entries]
  );

  return (
    <>
      <SectionHeader
        eyebrow={{ en: `IV · Question ${p.id} of ${PROMPTS.length}`, zh: `IV · 第 ${p.id} 问 / 共 ${PROMPTS.length}` }}
        title={{
          en: `Your journey: ${written} answered.`,
          zh: `你的旅程：已答 ${written} 问。`,
        }}
      />
      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-24">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
          {lang === "zh" ? "今日之问" : "Today's question"}
        </div>
        <h2 className="font-display text-3xl md:text-5xl leading-snug mb-6">{t(p.text, lang)}</h2>
        <p className="font-body text-base text-[var(--ink-soft)] leading-relaxed mb-8">
          {t(p.context, lang)}
          {p.thinker && (
            <>
              {" "}—{" "}
              <span className="italic">{t(p.thinker, lang)}</span>
            </>
          )}
        </p>

        <textarea
          value={entries[p.id] ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={lang === "zh" ? "在此下笔…（自动保存）" : "Begin writing… (saved automatically)"}
          className="w-full min-h-[14rem] p-5 font-display text-lg leading-relaxed bg-[var(--bg-alt)]/50 border border-[var(--rule)]"
        />

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setIdx((i) => (i - 1 + PROMPTS.length) % PROMPTS.length)}
            className="font-body text-xs uppercase tracking-wider px-4 py-2 border border-[var(--rule)] hover:border-[var(--ember)]"
          >
            ← {lang === "zh" ? "前一问" : "Previous"}
          </button>
          <div className="font-body text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)]">
            {p.depth === 1 && (lang === "zh" ? "浅" : "surface")}
            {p.depth === 2 && (lang === "zh" ? "中" : "mid")}
            {p.depth === 3 && (lang === "zh" ? "深" : "deep")}
          </div>
          <button
            onClick={() => setIdx((i) => (i + 1) % PROMPTS.length)}
            className="font-body text-xs uppercase tracking-wider px-4 py-2 border border-[var(--rule)] hover:border-[var(--ember)]"
          >
            {lang === "zh" ? "下一问" : "Next"} →
          </button>
        </div>

        <div className="mt-12">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ink-soft)] mb-3">
            {lang === "zh" ? "跳到任一问" : "Jump to any question"}
          </div>
          <div className="grid grid-cols-10 gap-1">
            {PROMPTS.map((pp, i) => (
              <button
                key={pp.id}
                onClick={() => setIdx(i)}
                className={`aspect-square text-[10px] font-body border ${
                  i === idx
                    ? "border-[var(--ember)] text-[var(--ember)]"
                    : entries[pp.id] && entries[pp.id].trim()
                    ? "border-[var(--ember)]/40 text-[var(--ember)]/70"
                    : "border-[var(--rule)] text-[var(--ink-soft)]"
                } hover:border-[var(--ember)]`}
              >
                {pp.id}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
