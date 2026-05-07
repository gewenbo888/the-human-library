"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { lsGet, lsSet } from "@/lib/storage";

const KEY = "thl.gratitude";
type Entry = { date: string; text: string };

export default function GardenPage() {
  const { lang } = useApp();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [val, setVal] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    setEntries(lsGet<Entry[]>(KEY, []));
  }, []);

  const add = () => {
    if (!val.trim()) return;
    const e: Entry = { date: new Date().toISOString(), text: val.trim() };
    const next = [...entries, e];
    setEntries(next);
    lsSet(KEY, next);
    setVal("");
  };

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "VI · Gratitude Garden", zh: "VI · 感恩花园" }}
        title={{ en: "Each gratitude becomes a flower.", zh: "每一份感恩——都是一朵花。" }}
        blurb={{
          en: "Click any flower to read what was given that day.",
          zh: "点开任一朵——读那一日所得之物。",
        }}
      />
      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-12">
        <div className="flex gap-3">
          <input
            type="text"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder={lang === "zh" ? "今日所得……" : "Today I'm grateful for…"}
            className="flex-1 px-4 py-3 font-body text-sm"
          />
          <button
            onClick={add}
            className="font-body text-xs tracking-wider uppercase px-5 py-2 border border-[var(--ember)] ember-glow"
          >
            {lang === "zh" ? "栽下" : "Plant"}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-24">
        {entries.length === 0 ? (
          <div className="font-body text-sm text-[var(--ink-soft)] text-center py-16">
            {lang === "zh" ? "花园等着——种第一朵吧。" : "The garden waits. Plant the first."}
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {entries.map((e, i) => (
              <button
                key={i}
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="aspect-square relative group"
                aria-label={`flower ${i + 1}`}
              >
                <span
                  className="absolute inset-0 rounded-full transition-transform group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${flowerColor(i)} 0%, transparent 65%)`,
                  }}
                />
                <span className="absolute inset-0 flex items-center justify-center font-display text-2xl text-[var(--ember)]">
                  ❀
                </span>
              </button>
            ))}
          </div>
        )}

        {openIdx != null && entries[openIdx] && (
          <div className="mt-10 p-6 border border-[var(--ember)] bg-[var(--bg-alt)]/40">
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-2">
              {new Date(entries[openIdx].date).toLocaleDateString(lang === "zh" ? "zh-CN" : "en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <p className="font-display text-xl leading-relaxed">{entries[openIdx].text}</p>
          </div>
        )}
      </div>
    </>
  );
}

function flowerColor(i: number) {
  const palette = ["#bd5208", "#c89a3a", "#d35462", "#5fa379", "#446ba0", "#9a4d6e", "#ffb340"];
  return palette[i % palette.length];
}
