"use client";

import { useEffect, useState } from "react";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { lsGet, lsSet } from "@/lib/storage";

const KEY = "thl.legacy";

type Legacy = {
  philosophy: string;
  lifeStory: string;
  futureLetter: string;
  toRemember: string;
};

const EMPTY: Legacy = { philosophy: "", lifeStory: "", futureLetter: "", toRemember: "" };

const PROMPTS: { id: keyof Legacy; title: { en: string; zh: string }; sub: { en: string; zh: string }; placeholder: { en: string; zh: string } }[] = [
  {
    id: "philosophy",
    title: { en: "Personal philosophy", zh: "个人哲学" },
    sub:   { en: "Three sentences someone could read at your funeral and recognize you.", zh: "三句话——若有人在你葬礼上读，他们能从中认出你。" },
    placeholder: { en: "I believe…", zh: "我相信……" },
  },
  {
    id: "lifeStory",
    title: { en: "Your life story — in chapters", zh: "你的人生——分章" },
    sub:   { en: "List the chapters of your life so far. Title each one.", zh: "列出你迄今为止人生的章节——给每一章起个标题。" },
    placeholder: { en: "Chapter one: …", zh: "第一章：……" },
  },
  {
    id: "futureLetter",
    title: { en: "A letter to whoever opens this in 20 years", zh: "致二十年后打开此信的人" },
    sub:   { en: "Tell them what mattered. Tell them what you'd do again.", zh: "告诉他们——什么真正要紧。告诉他们——你会再做一次什么。" },
    placeholder: { en: "Whoever you are reading this…", zh: "无论你是谁——若你读到此处……" },
  },
  {
    id: "toRemember",
    title: { en: "What you want to be remembered for", zh: "你想因什么被记住" },
    sub:   { en: "Not the resume. The thing under the resume.", zh: "不是履历——是履历下面的那件事。" },
    placeholder: { en: "I would like to be remembered for…", zh: "我希望因……被记住" },
  },
];

export default function LegacyPage() {
  const { lang } = useApp();
  const [data, setData] = useState<Legacy>(EMPTY);

  useEffect(() => {
    setData(lsGet<Legacy>(KEY, EMPTY));
  }, []);

  const set = (id: keyof Legacy, v: string) => {
    const next = { ...data, [id]: v };
    setData(next);
    lsSet(KEY, next);
  };

  const exportPdf = () => {
    if (typeof window === "undefined") return;
    const doc = `
The Human Library · Legacy Document

— Personal Philosophy —
${data.philosophy || "(empty)"}

— Life Story —
${data.lifeStory || "(empty)"}

— Letter to the Future —
${data.futureLetter || "(empty)"}

— What I Wish to Be Remembered For —
${data.toRemember || "(empty)"}

Saved: ${new Date().toLocaleString()}
`;
    const blob = new Blob([doc], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "human-library-legacy.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "IX · The Legacy Workshop", zh: "IX · 遗物坊" }}
        title={{ en: "What survives you, and what is it for?", zh: "你身后留下的——是什么？为什么？" }}
        blurb={{
          en: "These four documents take twenty minutes. They will outlast many things you spend longer on.",
          zh: "这四份文件——花二十分钟。它们将比你花更多时间做的许多事更耐久。",
        }}
      />
      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-24 space-y-10">
        {PROMPTS.map((p) => (
          <section key={p.id} className="border-l-2 border-[var(--ember)]/40 pl-5">
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-1">
              {t(p.title, lang)}
            </div>
            <h3 className="font-display text-2xl mb-3">{t(p.sub, lang)}</h3>
            <textarea
              value={data[p.id]}
              onChange={(e) => set(p.id, e.target.value)}
              placeholder={t(p.placeholder, lang)}
              className="w-full min-h-[10rem] p-4 font-display text-lg leading-relaxed bg-[var(--bg-alt)]/40"
            />
          </section>
        ))}

        <div className="flex flex-wrap gap-3 pt-6">
          <button
            onClick={exportPdf}
            className="font-body text-xs tracking-[0.3em] uppercase border border-[var(--ember)] px-6 py-3 ember-glow"
          >
            ↓ {lang === "zh" ? "导出文本" : "Download text"}
          </button>
          <span className="font-body text-xs text-[var(--ink-soft)] self-center">
            {lang === "zh" ? "也已自动保存于本浏览器" : "also saved locally in this browser"}
          </span>
        </div>
      </div>
    </>
  );
}
