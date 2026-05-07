"use client";

import { useApp } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { exportAll, resetAll } from "@/lib/storage";

export default function SettingsPage() {
  const { lang, setLang, theme, setTheme } = useApp();

  const onExport = () => {
    const data = exportAll();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "human-library-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const onReset = () => {
    if (typeof window === "undefined") return;
    const ok = window.confirm(
      lang === "zh"
        ? "确定清除你在本浏览器中所有的笔记、信件、感恩、价值与设置？"
        : "Permanently clear all your notes, letters, gratitude entries, values, and settings on this browser?"
    );
    if (!ok) return;
    resetAll();
    window.location.reload();
  };

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "XI · Settings", zh: "XI · 设置" }}
        title={{ en: "Adjust the room.", zh: "调一调这房间。" }}
      />
      <div className="max-w-2xl mx-auto px-4 md:px-8 pb-24 space-y-8">
        <Block label={lang === "zh" ? "语言" : "Language"}>
          <Toggle
            opts={[
              { id: "en", label: "English" },
              { id: "zh", label: "中文" },
            ]}
            value={lang}
            onChange={(v) => setLang(v as "en" | "zh")}
          />
        </Block>

        <Block label={lang === "zh" ? "主题" : "Theme"}>
          <Toggle
            opts={[
              { id: "light", label: lang === "zh" ? "明" : "Light" },
              { id: "dark", label: lang === "zh" ? "暗" : "Dark" },
            ]}
            value={theme}
            onChange={(v) => setTheme(v as "light" | "dark")}
          />
        </Block>

        <Block label={lang === "zh" ? "你的数据" : "Your data"}>
          <p className="font-body text-sm text-[var(--ink-soft)] mb-3">
            {lang === "zh"
              ? "你写下的一切——只在你的浏览器里。无后台、无账号、无追踪。"
              : "Everything you write lives only in this browser. No backend, no account, no tracking of content."}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onExport}
              className="font-body text-xs uppercase tracking-wider px-4 py-2 border border-[var(--rule)] hover:border-[var(--ember)]"
            >
              ↓ {lang === "zh" ? "导出 JSON" : "Export JSON"}
            </button>
            <button
              onClick={onReset}
              className="font-body text-xs uppercase tracking-wider px-4 py-2 border border-[var(--rule)] hover:border-red-500 hover:text-red-500"
            >
              ✕ {lang === "zh" ? "清除全部" : "Reset everything"}
            </button>
          </div>
        </Block>
      </div>
    </>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">{label}</div>
      {children}
    </section>
  );
}

function Toggle<T extends string>({
  opts,
  value,
  onChange,
}: {
  opts: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex border border-[var(--rule)]">
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={`px-4 py-2 font-body text-sm ${
            value === o.id ? "bg-[var(--ember)] text-[var(--bg)]" : "hover:bg-[var(--bg-alt)]"
          } transition-colors`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
