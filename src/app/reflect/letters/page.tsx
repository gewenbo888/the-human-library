"use client";

import { useEffect, useState } from "react";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { lsGet, lsSet } from "@/lib/storage";

const KEY = "thl.letters";

const TEMPLATES = [
  { id: "past",      title: { en: "Letter to your past self",         zh: "致从前的你" },        opening: { en: "Dear me at __,", zh: "亲爱的 __ 岁的我，" } },
  { id: "future",    title: { en: "Letter to your future self",       zh: "致未来的你" },        opening: { en: "Dear me at __,", zh: "亲爱的 __ 岁的我，" } },
  { id: "lost",      title: { en: "Letter to someone you've lost",    zh: "致你失去的人" },      opening: { en: "Dear __,",       zh: "亲爱的 __，" } },
  { id: "forgive",   title: { en: "Letter of forgiveness",            zh: "宽恕之信" },          opening: { en: "I have been carrying…", zh: "我一直背着……" } },
  { id: "gratitude", title: { en: "Letter of gratitude",              zh: "感谢之信" },          opening: { en: "Thank you for…", zh: "谢谢你……" } },
  { id: "unsent",    title: { en: "The letter you need to write",     zh: "你不得不写的那封信" }, opening: { en: "I never told you…", zh: "我从未对你说过……" } },
];

export default function LettersPage() {
  const { lang } = useApp();
  const [active, setActive] = useState(TEMPLATES[0].id);
  const [letters, setLetters] = useState<Record<string, string>>({});

  useEffect(() => {
    setLetters(lsGet<Record<string, string>>(KEY, {}));
  }, []);

  const onChange = (v: string) => {
    const next = { ...letters, [active]: v };
    setLetters(next);
    lsSet(KEY, next);
  };

  const tpl = TEMPLATES.find((x) => x.id === active)!;

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "IV · The Letter Writer", zh: "IV · 写信处" }}
        title={{ en: "Some words only land when written.", zh: "有些话——只有写下来才落得稳。" }}
        blurb={{ en: "Choose a recipient. Take your time.", zh: "选一个收信人。慢慢来。" }}
      />
      <div className="max-w-5xl mx-auto px-4 md:px-8 grid md:grid-cols-[280px_1fr] gap-8 pb-24">
        <aside>
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
            {lang === "zh" ? "信件" : "Letters"}
          </div>
          <ul className="space-y-1">
            {TEMPLATES.map((tpl) => (
              <li key={tpl.id}>
                <button
                  onClick={() => setActive(tpl.id)}
                  className={`w-full text-left p-3 border ${
                    active === tpl.id ? "border-[var(--ember)]" : "border-[var(--rule)]"
                  } hover:border-[var(--ember)] transition-colors font-display text-base`}
                >
                  {t(tpl.title, lang)}
                  {letters[tpl.id] && letters[tpl.id].length > 0 && (
                    <span className="ml-2 text-[var(--ember)]">●</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <h2 className="font-display text-3xl mb-6">{t(tpl.title, lang)}</h2>
          <div className="font-body text-sm text-[var(--ink-soft)] mb-2">{t(tpl.opening, lang)}</div>
          <textarea
            value={letters[active] ?? ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={lang === "zh" ? "..." : "..."}
            className="w-full min-h-[24rem] p-6 font-display text-lg leading-relaxed bg-[var(--bg-alt)]/50 border border-[var(--rule)]"
          />
          <div className="mt-3 font-body text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)]">
            {(letters[active] ?? "").length} {lang === "zh" ? "字" : "characters"}
            {" · "}
            {lang === "zh" ? "自动保存于本浏览器" : "saved locally in this browser"}
          </div>
        </div>
      </div>
    </>
  );
}
