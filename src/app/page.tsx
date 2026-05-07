"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useApp, t } from "@/contexts/Providers";
import { useEffect, useMemo, useState } from "react";
import { QUOTES } from "@/data/quotes";

const SECTIONS: {
  href: string;
  num: string;
  title: { en: string; zh: string };
  blurb: { en: string; zh: string };
}[] = [
  { href: "/emotions",      num: "I",    title: { en: "The Hall of Emotions",        zh: "情感大厅" },     blurb: { en: "Twelve feelings, with their etymology and their cure.", zh: "十二种感受——附其词源与解药。" } },
  { href: "/wisdom",        num: "II",   title: { en: "The Wisdom Archives",         zh: "智慧档案" },     blurb: { en: "150 quotes across 30 thinkers and 6 eras.",            zh: "横跨三十位思想家、六个时代的一百五十句。" } },
  { href: "/stories",       num: "III",  title: { en: "Universal Experiences",       zh: "经历集" },       blurb: { en: "Eight stories about what we all eventually live through.", zh: "八则故事——讲我们终将经历之事。" } },
  { href: "/reflect",       num: "IV",   title: { en: "The Reflection Chamber",      zh: "省思室" },       blurb: { en: "100 questions, a letter writer, a values explorer.",   zh: "一百问、写信处、价值探索。" } },
  { href: "/constellation", num: "V",    title: { en: "The Connection Constellation", zh: "连结星图" },    blurb: { en: "How ideas travel through time and people.",            zh: "看思想如何穿越时间与人。" } },
  { href: "/practice",      num: "VI",   title: { en: "The Practice Hall",            zh: "练习厅" },     blurb: { en: "Daily rituals — Stoic, contemplative, embodied.",     zh: "日常仪式——斯多葛、沉思、入身。" } },
  { href: "/gallery",       num: "VII",  title: { en: "The Gallery of Achievement",   zh: "成就馆" },     blurb: { en: "Five thousand years of breakthroughs in one corridor.", zh: "五千年的突破——长廊一览。" } },
  { href: "/sanctuary",     num: "VIII", title: { en: "The Sanctuary",                zh: "栖所" },       blurb: { en: "When the day is too much. Tools for hard hours.",      zh: "当一天太重——为艰难时刻所备之工具。" } },
  { href: "/legacy",        num: "IX",   title: { en: "The Legacy Workshop",          zh: "遗物坊" },     blurb: { en: "Personal philosophy, life chapters, future letters.", zh: "个人哲学、生命之章、给未来的信。" } },
  { href: "/reading",       num: "X",    title: { en: "The Reading Room",             zh: "阅览室" },     blurb: { en: "Long-form essays on life's deepest questions.",        zh: "关于人生深问的长文。" } },
];

export default function Home() {
  const { lang, sound, setSound, reducedMotion } = useApp();
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const fullTitle = lang === "zh" ? "欢迎来到人类图书馆。" : "Welcome to The Human Library.";

  // Curated 12-quote opening carousel
  const carousel = useMemo(() => {
    const ids = ["q011","q060","q067","q061","q142","q103","q079","q108","q026","q036","q070","q119"];
    return ids.map((id) => QUOTES.find((q) => q.id === id)!).filter(Boolean);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setCarouselIdx((i) => (i + 1) % carousel.length), 6500);
    return () => clearInterval(id);
  }, [carousel.length]);

  useEffect(() => {
    if (reducedMotion) {
      setTyped(fullTitle);
      return;
    }
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(fullTitle.slice(0, i));
      if (i >= fullTitle.length) clearInterval(id);
    }, 65);
    return () => clearInterval(id);
  }, [fullTitle, reducedMotion]);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* candlelight ambience */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/3 w-[40rem] h-[40rem] candle-aura animate-ember-flicker" />
          <div className="absolute top-32 right-10 w-[20rem] h-[20rem] candle-aura animate-ember-flicker" style={{ animationDelay: "1.6s" }} />
          <Particles />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-20 md:pt-32 pb-20 md:pb-28">
          <div className="font-body text-[11px] tracking-[0.4em] uppercase text-[var(--ember)] mb-6">
            {lang === "zh" ? "落成于 2026·首版" : "Founded 2026 · First Edition"}
          </div>
          <h1 className="font-display text-5xl md:text-7xl xl:text-8xl leading-[1.05] tracking-tight max-w-5xl">
            {typed}
            <span className="inline-block w-[0.6ch] h-[0.9em] -mb-[0.05em] ml-1 bg-[var(--ember)] animate-ember-flicker align-baseline" />
          </h1>
          <p className="mt-8 max-w-2xl font-body text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
            {lang === "zh"
              ? "人类一再面对相同的问题——爱、恐惧、悲伤、希望、失败、连结。这是一座为这些问题搭建的图书馆——你会发现，你并不孤独。"
              : "Humans, again and again, have faced the same questions — love, fear, grief, hope, failure, connection. This is a library built for those questions. You are not the first to ask them."}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/wisdom"
              className="group relative inline-flex items-center gap-3 border border-[var(--ember)] px-7 py-3 font-body text-sm tracking-[0.2em] uppercase ember-glow transition-transform hover:translate-y-[-1px]"
            >
              <span className="relative z-10">{lang === "zh" ? "进入图书馆" : "Enter the Library"}</span>
              <span className="relative z-10">→</span>
            </Link>
            <button
              onClick={() => setSound(!sound)}
              className="inline-flex items-center gap-2 border border-[var(--rule)] px-5 py-3 font-body text-xs tracking-wider uppercase hover:border-[var(--ember)] transition-colors"
            >
              {sound ? "♪" : "♪̸"} {lang === "zh" ? (sound ? "声音 开" : "声音 关") : sound ? "Sound on" : "Sound off"}
            </button>
          </div>

          {/* Quote carousel */}
          <div className="mt-20 md:mt-28 max-w-4xl">
            <div className="font-body text-[10px] tracking-[0.4em] uppercase text-[var(--ink-soft)] mb-6">
              {lang === "zh" ? "回声" : "Echoes"}
            </div>
            <div className="relative h-44 md:h-32">
              {carousel.map((q, idx) => (
                <motion.figure
                  key={q.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: idx === carouselIdx ? 1 : 0 }}
                  transition={{ duration: 1.4 }}
                >
                  <blockquote className="font-display text-2xl md:text-3xl leading-snug">
                    {t(q.text, lang)}
                  </blockquote>
                  <figcaption className="font-body text-[11px] tracking-[0.18em] uppercase text-[var(--ink-soft)] mt-3">
                    — {t(q.authorName, lang)}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS THIS */}
      <section className="border-y border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24 grid md:grid-cols-3 gap-10">
          <div>
            <div className="font-body text-[10px] tracking-[0.32em] uppercase text-[var(--ember)] mb-4">
              {lang === "zh" ? "这是什么？" : "What is this?"}
            </div>
            <h2 className="font-display text-3xl md:text-4xl leading-tight">
              {lang === "zh" ? "一座纸页所成的栖所。" : "A sanctuary made of pages."}
            </h2>
          </div>
          <div className="md:col-span-2 font-body text-[var(--ink-soft)] text-base leading-relaxed space-y-4">
            <p>
              {lang === "zh"
                ? "人类图书馆收藏不是事实，而是经过他人活过、思考过、写下过的——关于如何为人的发现。它不告诉你怎么活，它把许多人怎么活的——并排放在你眼前。"
                : "The Human Library is not a collection of facts. It is a collection of discoveries about being human — discoveries that other people lived, thought through, and wrote down. It does not tell you how to live. It places, side by side, many ways that other people did."}
            </p>
            <p>
              {lang === "zh"
                ? "你会找到引述、随笔、故事、提示、冥想，与练习。每一件——都用中英双语呈现。每一件——都为你保留余地。"
                : "You will find quotes, essays, stories, prompts, meditations, and practices. Each is presented bilingually, in English and 中文. Each leaves you room."}
            </p>
            <p>
              {lang === "zh"
                ? "这座图书馆是私人的。你的笔记、收藏、信件——只在你的浏览器里。无后台、无追踪、无账号。带走你想要的——如同从图书馆借书。"
                : "It is a private library. Your notes, favorites, and letters live only in this browser. No backend. No tracking of content. No account. You take what you take, the way one takes a book home from a library."}
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 text-center">
          {[
            { n: "150",  l: { en: "Quotes",        zh: "引语" } },
            { n: "30",   l: { en: "Thinkers",      zh: "思想家" } },
            { n: "100",  l: { en: "Daily prompts", zh: "省思题" } },
            { n: "5,000",l: { en: "Years covered",  zh: "覆盖年" } },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="font-display text-4xl md:text-5xl text-[var(--ember)]">{s.n}</div>
              <div className="font-body text-[10px] tracking-[0.32em] uppercase text-[var(--ink-soft)] mt-2">
                {t(s.l, lang)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTIONS */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="mb-12">
          <div className="font-body text-[10px] tracking-[0.32em] uppercase text-[var(--ember)] mb-3">
            {lang === "zh" ? "馆中诸厅" : "The Halls"}
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            {lang === "zh" ? "选一扇门进。" : "Pick a door."}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)]">
          {SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-7 md:p-8 flex flex-col gap-4 min-h-[12rem]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[var(--ember)] text-2xl">{s.num}</span>
                <span className="font-body text-xs text-[var(--ink-soft)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {lang === "zh" ? "进入 →" : "Enter →"}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-[1.65rem] leading-tight">{t(s.title, lang)}</h3>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {t(s.blurb, lang)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

/* Minimal canvas-free particles using framer drift */
function Particles() {
  const { reducedMotion } = useApp();
  if (reducedMotion) return null;
  const dots = Array.from({ length: 18 });
  return (
    <div aria-hidden className="absolute inset-0">
      {dots.map((_, i) => {
        const left = (i * 137.5) % 100;
        const top = (i * 73.3) % 100;
        const size = 1 + ((i * 17) % 3);
        const delay = (i * 0.6) % 6;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-[var(--ember)] animate-drift"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              opacity: 0.35,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
