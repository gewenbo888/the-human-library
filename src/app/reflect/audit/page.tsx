"use client";

import { useEffect, useState } from "react";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { LIFE_AREAS } from "@/data/values";
import { lsGet, lsSet } from "@/lib/storage";

const KEY = "thl.audit";

export default function AuditPage() {
  const { lang } = useApp();
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const init = lsGet<Record<string, number>>(KEY, {});
    const filled: Record<string, number> = {};
    LIFE_AREAS.forEach((a) => (filled[a.id] = init[a.id] ?? 5));
    setScores(filled);
  }, []);

  const setScore = (id: string, v: number) => {
    const next = { ...scores, [id]: v };
    setScores(next);
    lsSet(KEY, next);
  };

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "IV · Life Audit", zh: "IV · 人生审计" }}
        title={{ en: "How is each part of your life right now?", zh: "你人生的每一面——此刻如何？" }}
        blurb={{
          en: "Rate each from 1 (struggling) to 10 (thriving). Honesty is the only hard part.",
          zh: "每一面从 1 (吃力) 到 10 (兴盛) 自评——诚实，是唯一的难处。",
        }}
      />
      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-24 grid gap-6">
        {LIFE_AREAS.map((area) => (
          <div key={area.id} className="border border-[var(--rule)] p-5">
            <div className="flex items-baseline justify-between mb-3 gap-3">
              <div className="font-display text-xl">{t(area.name, lang)}</div>
              <div className="font-display text-2xl text-[var(--ember)]">{scores[area.id] ?? 5}</div>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={scores[area.id] ?? 5}
              onChange={(e) => setScore(area.id, Number(e.target.value))}
              className="w-full accent-[var(--ember)]"
            />
            <div className="flex justify-between font-body text-[10px] text-[var(--ink-soft)] mt-2 uppercase tracking-wider">
              <span>{lang === "zh" ? "吃力" : "struggling"}</span>
              <span>{lang === "zh" ? "兴盛" : "thriving"}</span>
            </div>
          </div>
        ))}

        <div className="mt-6 p-5 border border-[var(--ember)] bg-[var(--bg-alt)]/40">
          <div className="font-body text-[10px] uppercase tracking-[0.3em] text-[var(--ember)] mb-2">
            {lang === "zh" ? "焦点建议" : "Where to focus"}
          </div>
          <p className="font-display text-base leading-relaxed">
            {(() => {
              const min = Object.entries(scores).sort((a, b) => a[1] - b[1])[0];
              if (!min) return null;
              const area = LIFE_AREAS.find((a) => a.id === min[0])!;
              return lang === "zh"
                ? `从『${t(area.name, lang)}』开始——它的得分最低 (${min[1]})。一周内做一件具体的小事去推它。`
                : `Start with "${t(area.name, lang)}" — it scored lowest (${min[1]}). One small concrete action this week.`;
            })()}
          </p>
        </div>
      </div>
    </>
  );
}
