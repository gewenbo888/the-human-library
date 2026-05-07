"use client";

import Link from "next/link";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";

const TOOLS = [
  {
    href: "/reflect/questions",
    title: { en: "The Questioning Journey", zh: "问询之旅" },
    blurb: { en: "100 profound questions, with context and journal space.", zh: "一百问——附背景与下笔之处。" },
  },
  {
    href: "/reflect/letters",
    title: { en: "The Letter Writer", zh: "写信处" },
    blurb: { en: "Write to your past self, your future self, or someone you've lost.", zh: "致从前的你、未来的你、或你失去的人。" },
  },
  {
    href: "/reflect/values",
    title: { en: "The Values Explorer", zh: "价值探索" },
    blurb: { en: "Sort 32 values to find your inner compass.", zh: "整理三十二张价值卡——找出你内在的罗盘。" },
  },
  {
    href: "/reflect/audit",
    title: { en: "Life Audit", zh: "人生审计" },
    blurb: { en: "Wheel of life — see your eight quadrants at a glance.", zh: "人生之轮——一眼望见八个面向。" },
  },
];

export default function ReflectIndex() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "IV · The Reflection Chamber", zh: "IV · 省思室" }}
        title={{ en: "An intimate space for finding out what you actually think.", zh: "一个为『弄清自己到底在想什么』而设的私密之地。" }}
        blurb={{
          en: "Everything you write here lives only in this browser. We never see it.",
          zh: "你在此写的——只存在你的浏览器里。我们看不到。",
        }}
      />
      <div className="max-w-5xl mx-auto px-4 md:px-8 grid sm:grid-cols-2 gap-px bg-[var(--rule)]">
        {TOOLS.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-8 min-h-[12rem] flex flex-col gap-3"
          >
            <h3 className="font-display text-2xl">{t(tool.title, lang)}</h3>
            <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(tool.blurb, lang)}</p>
            <span className="mt-auto font-body text-[10px] uppercase tracking-[0.3em] text-[var(--ember)]">
              {lang === "zh" ? "进入 →" : "Open →"}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
