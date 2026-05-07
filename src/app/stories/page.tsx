"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { STORIES, STORY_CATEGORIES } from "@/data/stories";

export default function StoriesPage() {
  const { lang } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "first" | "transition" | "challenge" | "triumph">("all");

  const filtered = filter === "all" ? STORIES : STORIES.filter((s) => s.category === filter);
  const story = open ? STORIES.find((s) => s.id === open) : null;

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "III · Universal Experiences", zh: "III · 经历集" }}
        title={{ en: "Stories you'll recognize, even if you've never lived them.", zh: "你会认得的故事——哪怕你从未亲历。" }}
        blurb={{
          en: "Curated narratives about what we all eventually meet.",
          zh: "关于我们终将遭遇之事的几则叙述。",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-10">
        <div className="flex flex-wrap gap-2 font-body text-xs uppercase tracking-wider">
          <Pill active={filter === "all"} onClick={() => setFilter("all")}>
            {lang === "zh" ? "全部" : "All"}
          </Pill>
          {STORY_CATEGORIES.map((c) => (
            <Pill key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
              {t(c.name, lang)}
            </Pill>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-[var(--rule)]">
        {filtered.map((s) => (
          <button
            key={s.id}
            onClick={() => setOpen(s.id)}
            className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors text-left p-7 min-h-[14rem] flex flex-col gap-3 group"
          >
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)]">
              {t(STORY_CATEGORIES.find((c) => c.id === s.category)!.name, lang)} · {s.readingMin}{lang === "zh" ? "分钟" : " min"}
            </div>
            <h3 className="font-display text-2xl leading-tight group-hover:text-[var(--ember)] transition-colors">
              {t(s.title, lang)}
            </h3>
            <div className="mt-auto font-body text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
              {lang === "zh" ? "翻开 →" : "Open →"}
            </div>
          </button>
        ))}
      </div>

      {/* Reader modal */}
      <AnimatePresence>
        {story && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--bg)]/95 backdrop-blur-md overflow-y-auto"
            onClick={() => setOpen(null)}
          >
            <div
              className="max-w-2xl mx-auto px-6 py-16 md:py-24"
              onClick={(ev) => ev.stopPropagation()}
            >
              <button
                onClick={() => setOpen(null)}
                className="font-body text-xs tracking-wider uppercase border border-[var(--rule)] px-3 py-1 mb-8 hover:border-[var(--ember)]"
              >
                ← {lang === "zh" ? "合上" : "Close"}
              </button>
              <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
                {t(STORY_CATEGORIES.find((c) => c.id === story.category)!.name, lang)} · {story.readingMin}{lang === "zh" ? "分钟" : " min"}
              </div>
              <h2 className="font-display text-3xl md:text-5xl leading-tight mb-8">{t(story.title, lang)}</h2>
              <article className="serif-body text-lg md:text-xl">
                {t(story.body, lang).split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </article>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Pill({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 border ${
        active ? "border-[var(--ember)] text-[var(--ember)]" : "border-[var(--rule)] text-[var(--ink-soft)]"
      } hover:border-[var(--ember)] transition-colors`}
    >
      {children}
    </button>
  );
}
