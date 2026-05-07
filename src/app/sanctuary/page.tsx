"use client";

import Link from "next/link";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { QUOTES } from "@/data/quotes";
import QuoteCard from "@/components/QuoteCard";
import { useMemo } from "react";

const HELPLINES: { region: { en: string; zh: string }; line: string; phone: string }[] = [
  { region: { en: "International — Befrienders Worldwide", zh: "国际 — Befrienders Worldwide" }, line: "befrienders.org", phone: "" },
  { region: { en: "United States — 988 Suicide & Crisis Lifeline",     zh: "美国 — 988 自杀与危机生命线" },           line: "988lifeline.org", phone: "988" },
  { region: { en: "United Kingdom — Samaritans",                       zh: "英国 — 撒玛利亚会" },                   line: "samaritans.org",  phone: "116 123" },
  { region: { en: "China — 北京心理危机研究与干预中心",                zh: "中国 — 北京心理危机研究与干预中心" },     line: "crisis.org.cn",   phone: "010-82951332" },
  { region: { en: "Hong Kong — The Samaritans",                        zh: "香港 — 撒玛利亚防止自杀会" },            line: "sbhk.org.hk",     phone: "2389 2222" },
  { region: { en: "Australia — Lifeline",                              zh: "澳大利亚 — Lifeline" },                  line: "lifeline.org.au", phone: "13 11 14" },
];

export default function SanctuaryPage() {
  const { lang } = useApp();

  const comfort = useMemo(() => {
    const ids = ["q061","q064","q068","q069","q142","q120","q133","q134","q065","q070"];
    return ids.map((id) => QUOTES.find((q) => q.id === id)!).filter(Boolean);
  }, []);

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "VIII · The Sanctuary", zh: "VIII · 栖所" }}
        title={{ en: "If you came in tired, sit here for a while.", zh: "若你疲惫而来——在此先坐一坐。" }}
        blurb={{
          en: "Tools for hard hours. You don't need to be in crisis to use them.",
          zh: "为艰难时刻所备之工具——不必非要陷入危机才能用。",
        }}
      />

      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-12">
        <Link
          href="/practice/breathe"
          className="block p-6 border border-[var(--ember)] ember-glow text-center"
        >
          <div className="font-body text-[10px] tracking-[0.4em] uppercase text-[var(--ember)] mb-2">
            {lang === "zh" ? "立刻能做的一件事" : "One thing you can do right now"}
          </div>
          <div className="font-display text-2xl">
            {lang === "zh" ? "做一轮盒式呼吸 — 4·4·4·4" : "Take one round of box breathing — 4·4·4·4"}
          </div>
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-12">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
          {lang === "zh" ? "5-4-3-2-1 接地练习" : "5-4-3-2-1 grounding"}
        </div>
        <ul className="space-y-3 font-display text-lg">
          <li className="border-l-2 border-[var(--rule)] pl-4">
            {lang === "zh" ? "5 件你看得到的东西。" : "5 things you can see."}
          </li>
          <li className="border-l-2 border-[var(--rule)] pl-4">
            {lang === "zh" ? "4 件你触得到的东西。" : "4 things you can touch."}
          </li>
          <li className="border-l-2 border-[var(--rule)] pl-4">
            {lang === "zh" ? "3 个你听得到的声音。" : "3 things you can hear."}
          </li>
          <li className="border-l-2 border-[var(--rule)] pl-4">
            {lang === "zh" ? "2 种你闻得到的气味。" : "2 things you can smell."}
          </li>
          <li className="border-l-2 border-[var(--rule)] pl-4">
            {lang === "zh" ? "1 件你尝得到的味道。" : "1 thing you can taste."}
          </li>
        </ul>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-16">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
          {lang === "zh" ? "需要立刻找人讲" : "If you need to talk to someone now"}
        </div>
        <ul className="space-y-2 font-body text-sm">
          {HELPLINES.map((h, i) => (
            <li key={i} className="flex flex-wrap gap-x-4 gap-y-1 items-baseline border-b border-[var(--rule)] py-2">
              <span className="font-display text-base">{t(h.region, lang)}</span>
              <span className="text-[var(--ink-soft)]">{h.line}</span>
              {h.phone && <span className="text-[var(--ember)] tabular-nums">{h.phone}</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 pb-24">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
          {lang === "zh" ? "供你携带之言" : "Words to keep with you"}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {comfort.map((q) => (
            <QuoteCard key={q.id} q={q} dense />
          ))}
        </div>
      </div>
    </>
  );
}
