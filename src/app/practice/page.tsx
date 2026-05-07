"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { PRACTICES } from "@/data/practices";
import Link from "next/link";

const KIND_LABEL: Record<string, { en: string; zh: string }> = {
  morning: { en: "Morning", zh: "晨起" },
  meditation: { en: "Meditation", zh: "冥想" },
  stoic: { en: "Stoic", zh: "斯多葛" },
  evening: { en: "Evening", zh: "晚省" },
  memorize: { en: "Memorize", zh: "记诵" },
};

export default function PracticePage() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "VI · The Practice Hall", zh: "VI · 练习厅" }}
        title={{ en: "Wisdom is what you remember to do.", zh: "智慧——是你记得去做的事。" }}
        blurb={{
          en: "Eight practices that fit into ordinary days. Pick one. Try it for a week.",
          zh: "八个可嵌入寻常日子的练习——选一个，试一周。",
        }}
      />
      <div className="max-w-5xl mx-auto px-4 md:px-8 grid sm:grid-cols-2 gap-px bg-[var(--rule)] mb-16">
        {PRACTICES.map((pr) => (
          <article
            key={pr.id}
            className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-7 md:p-8 flex flex-col gap-3"
          >
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)]">
              {t(KIND_LABEL[pr.kind], lang)} · {pr.duration} {lang === "zh" ? "分钟" : "min"}
            </div>
            <h3 className="font-display text-2xl leading-tight">{t(pr.title, lang)}</h3>
            <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(pr.body, lang)}</p>
          </article>
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 mb-24 grid sm:grid-cols-3 gap-px bg-[var(--rule)]">
        <Link href="/practice/breathe" className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors flex flex-col gap-2">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)]">{lang === "zh" ? "立即可用" : "Tools"}</div>
          <div className="font-display text-xl">{lang === "zh" ? "呼吸器" : "Breath visualizer"}</div>
          <div className="font-body text-sm text-[var(--ink-soft)]">{lang === "zh" ? "盒式呼吸 4·4·4·4" : "Box breathing 4·4·4·4"}</div>
        </Link>
        <Link href="/practice/timer" className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors flex flex-col gap-2">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)]">{lang === "zh" ? "立即可用" : "Tools"}</div>
          <div className="font-display text-xl">{lang === "zh" ? "冥想计时" : "Meditation timer"}</div>
          <div className="font-body text-sm text-[var(--ink-soft)]">{lang === "zh" ? "5 / 10 / 20 分钟" : "5 / 10 / 20 minutes"}</div>
        </Link>
        <Link href="/practice/garden" className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors flex flex-col gap-2">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)]">{lang === "zh" ? "立即可用" : "Tools"}</div>
          <div className="font-display text-xl">{lang === "zh" ? "感恩花园" : "Gratitude garden"}</div>
          <div className="font-body text-sm text-[var(--ink-soft)]">{lang === "zh" ? "每条记录 → 一朵花" : "Each entry becomes a flower"}</div>
        </Link>
      </div>
    </>
  );
}
