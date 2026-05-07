"use client";

import { useEffect, useState } from "react";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { VALUES } from "@/data/values";
import { lsGet, lsSet } from "@/lib/storage";

const KEY = "thl.values";

export default function ValuesPage() {
  const { lang } = useApp();
  const [chosen, setChosen] = useState<string[]>([]);

  useEffect(() => {
    setChosen(lsGet<string[]>(KEY, []));
  }, []);

  const toggle = (id: string) => {
    setChosen((prev) => {
      let next: string[];
      if (prev.includes(id)) next = prev.filter((x) => x !== id);
      else if (prev.length < 5) next = [...prev, id];
      else next = prev;
      lsSet(KEY, next);
      return next;
    });
  };

  const reorder = (id: string, dir: -1 | 1) => {
    setChosen((prev) => {
      const i = prev.indexOf(id);
      if (i < 0) return prev;
      const j = i + dir;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      lsSet(KEY, next);
      return next;
    });
  };

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "IV · Values Explorer", zh: "IV · 价值探索" }}
        title={{ en: "Pick five. Then rank them.", zh: "选五个——再排序。" }}
        blurb={{
          en: "When values conflict — and they will — the order matters more than the list.",
          zh: "当价值彼此冲突时——而它们一定会——次序比清单更要紧。",
        }}
      />
      <div className="max-w-5xl mx-auto px-4 md:px-8 grid md:grid-cols-[1fr_320px] gap-10 pb-24">
        <div>
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
            {lang === "zh" ? "价值卡 (32)" : "Value cards (32)"}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {VALUES.map((v) => {
              const selected = chosen.includes(v.id);
              return (
                <button
                  key={v.id}
                  onClick={() => toggle(v.id)}
                  className={`p-3 font-display text-base border ${
                    selected ? "border-[var(--ember)] text-[var(--ember)]" : "border-[var(--rule)]"
                  } hover:border-[var(--ember)] transition-colors`}
                >
                  {t(v.name, lang)}
                </button>
              );
            })}
          </div>
        </div>

        <aside>
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
            {lang === "zh" ? "你的核心 (5)" : "Your top 5"}
          </div>
          <ol className="space-y-2">
            {chosen.length === 0 && (
              <li className="font-body text-sm text-[var(--ink-soft)]">
                {lang === "zh" ? "选下一张卡，开始 →" : "Tap any card to begin →"}
              </li>
            )}
            {chosen.map((id, i) => {
              const v = VALUES.find((x) => x.id === id)!;
              return (
                <li
                  key={id}
                  className="flex items-center gap-3 p-3 border border-[var(--rule)]"
                >
                  <span className="font-display text-2xl text-[var(--ember)] w-6">{i + 1}</span>
                  <span className="font-display text-base flex-1">{t(v.name, lang)}</span>
                  <span className="flex flex-col gap-0.5 text-[10px]">
                    <button onClick={() => reorder(id, -1)} className="hover:text-[var(--ember)]">▲</button>
                    <button onClick={() => reorder(id, 1)} className="hover:text-[var(--ember)]">▼</button>
                  </span>
                </li>
              );
            })}
          </ol>
          {chosen.length === 5 && (
            <div className="mt-6 p-5 border border-[var(--ember)] bg-[var(--bg-alt)]/40">
              <div className="font-body text-[10px] uppercase tracking-[0.3em] text-[var(--ember)] mb-2">
                {lang === "zh" ? "你的宣言" : "Your manifesto"}
              </div>
              <p className="font-display text-base leading-relaxed">
                {lang === "zh" ? "我以" : "I live, in this order, by "}
                {chosen
                  .map((id) => t(VALUES.find((x) => x.id === id)!.name, lang))
                  .join(lang === "zh" ? "、" : ", ")}
                {lang === "zh" ? "为序而活。" : "."}
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
