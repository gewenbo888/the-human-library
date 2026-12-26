"use client";

import Link from "next/link";
import { useApp, t } from "@/contexts/Providers";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const NAV: { href: string; label: { en: string; zh: string } }[] = [
  { href: "/",                label: { en: "Entrance",       zh: "入口" } },
  { href: "/emotions",        label: { en: "Emotions",       zh: "情感大厅" } },
  { href: "/wisdom",          label: { en: "Wisdom",         zh: "智慧档案" } },
  { href: "/stories",         label: { en: "Stories",        zh: "经历集" } },
  { href: "/reflect",         label: { en: "Reflection",     zh: "省思室" } },
  { href: "/constellation",   label: { en: "Constellation",  zh: "星图" } },
  { href: "/practice",        label: { en: "Practice",       zh: "练习厅" } },
  { href: "/gallery",         label: { en: "Gallery",        zh: "成就馆" } },
  { href: "/sanctuary",       label: { en: "Sanctuary",      zh: "栖所" } },
  { href: "/legacy",          label: { en: "Legacy",         zh: "遗物坊" } },
  { href: "/reading",         label: { en: "Reading",        zh: "阅览室" } },
  { href: "/settings",        label: { en: "Settings",       zh: "设置" } },
];

export default function Chrome({ children }: { children: React.ReactNode }) {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/70 border-b border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative inline-block w-8 h-8">
              <span className="absolute inset-0 candle-aura rounded-full" />
              <span className="absolute inset-0 flex items-center justify-center font-display text-2xl text-[var(--ember)] animate-ember-flicker">✦</span>
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-lg tracking-tight">The Human Library</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)] font-body">人类图书馆</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 font-body text-[13px]">
            {NAV.slice(1, 9).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[var(--ink-soft)] hover:text-[var(--ember)] transition-colors"
              >
                {t(item.label, lang)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "zh" : "en")}
              className="font-body text-[12px] tracking-wider px-2.5 py-1 border border-[var(--rule)] hover:border-[var(--ember)] transition-colors uppercase"
              aria-label="toggle language"
            >
              {lang === "en" ? "中文" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              className="font-body text-[12px] px-2.5 py-1 border border-[var(--rule)] hover:border-[var(--ember)] transition-colors"
              aria-label="toggle theme"
            >
              {theme === "dark" ? "☾" : "☀"}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden font-body text-[12px] px-2.5 py-1 border border-[var(--rule)] hover:border-[var(--ember)] transition-colors"
              aria-label="open menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-[var(--bg)]/95 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <div className="max-w-md mx-auto px-8 pt-24" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 font-body text-sm px-3 py-1 border border-[var(--rule)]"
              >
                ✕
              </button>
              <ul className="space-y-3">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-2 font-display text-2xl border-b border-[var(--rule)]"
                      onClick={() => setOpen(false)}
                    >
                      {t(item.label, lang)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-[80vh]">{children}</main>

      <aside className="border-t border-[var(--rule)] bg-[var(--bg-alt)]/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="font-body text-xs md:text-sm text-[var(--ink-soft)]">
            <span className="text-[var(--ember)] uppercase tracking-[0.2em] text-[10px] mr-3">
              {lang === "zh" ? "随身带走的离线工具" : "Owned Offline Toolkits"}
            </span>
            {lang === "zh"
              ? "把这里的思考带回日常：CBT 认知韧性 App ($9.99/¥29) · 21 天多巴胺重置 ($4.99/¥19) · 18 万字《现实主权》($29/¥99)"
              : "Take this practice offline: CBT Resilience App ($9.99) · 21-Day Dopamine Reset ($4.99) · Reality Sovereignty ($29)"}
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0 font-body text-xs tracking-wider uppercase">
            <a
              href="https://psyverse.fun/pay?src=the-human-library&sku=cbt#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--ember)] px-3.5 py-2 text-[var(--ember)] hover:bg-[var(--ember)] hover:text-[var(--bg)] transition-colors"
            >
              {lang === "zh" ? "CBT 工具包 · ¥29 →" : "CBT Kit · $9.99 →"}
            </a>
            <a
              href="https://psyverse.fun/pay?src=the-human-library&sku=dopamine#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--rule)] px-3.5 py-2 hover:border-[var(--ember)] transition-colors"
            >
              {lang === "zh" ? "多巴胺重置 · ¥19 →" : "Dopamine Reset · $4.99 →"}
            </a>
            <a
              href="https://psyverse.fun/pay?src=the-human-library&sku=master#checkout"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--rule)] px-3.5 py-2 hover:border-[var(--ember)] transition-colors"
            >
              {lang === "zh" ? "《现实主权》· ¥99 →" : "Reality Sovereignty · $29 →"}
            </a>
          </div>
        </div>
      </aside>

      <footer className="border-t border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 font-body text-[12px] text-[var(--ink-soft)] flex flex-col md:flex-row gap-3 md:gap-8 justify-between items-start md:items-center">
          <div>
            <div className="font-display text-base text-[var(--ink)]">The Human Library · 人类图书馆</div>
            <div className="mt-1 opacity-70">
              {lang === "zh"
                ? "穿越文明的智慧、情感与实践——双语，可交互。"
                : "Wisdom, emotion, and practice across civilizations — bilingual, interactive."}
            </div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a className="hover:text-[var(--ember)]" href="https://psyverse.fun/pay?src=the-human-library&sku=master#checkout" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "《现实主权》(¥99/¥199)" : "Reality Sovereignty ($29/$49)"}
            </a>
            <a className="hover:text-[var(--ember)]" href="https://psyverse.fun/pay?src=the-human-library&sku=cbt#arsenal" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "CBT 工具箱 (¥29)" : "CBT Kit ($9.99)"}
            </a>
            <a className="hover:text-[var(--ember)]" href="https://sovereign-ai.psyverse.fun/?src=the-human-library" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "83 AI 工具 ($59)" : "83 AI Tools ($59)"}
            </a>
            <a className="hover:text-[var(--ember)]" href="https://ai-for-money.psyverse.fun/?src=the-human-library" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "AI 搞钱配方" : "AI for Money"}
            </a>
            <a className="hover:text-[var(--ember)]" href="https://psyverse.fun/payment?src=the-human-library" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "统一收款" : "Payment"}
            </a>
            <Link className="hover:text-[var(--ember)]" href="/sanctuary">
              {lang === "zh" ? "心理求助" : "If you're struggling"}
            </Link>
            <Link className="hover:text-[var(--ember)]" href="/settings">
              {lang === "zh" ? "设置" : "Settings"}
            </Link>
            <a className="hover:text-[var(--ember)]" href="https://psyverse.fun" target="_blank" rel="noreferrer">
              psyverse.fun
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
