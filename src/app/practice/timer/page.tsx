"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";

const PRESETS = [5, 10, 20];

export default function TimerPage() {
  const { lang } = useApp();
  const [seconds, setSeconds] = useState(300);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running, seconds]);

  useEffect(() => {
    if (seconds === 0) setRunning(false);
  }, [seconds]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "VI · Meditation Timer", zh: "VI · 冥想计时" }}
        title={{ en: "Sit still. Notice the breath.", zh: "坐下。觉察呼吸。" }}
      />
      <div className="max-w-2xl mx-auto px-4 md:px-8 pb-24 flex flex-col items-center gap-10">
        <div className="font-display text-8xl md:text-9xl tabular-nums text-[var(--ember)]">
          {mm}:{ss}
        </div>
        <div className="flex gap-3">
          {PRESETS.map((m) => (
            <button
              key={m}
              onClick={() => {
                setSeconds(m * 60);
                setRunning(false);
              }}
              className="font-body text-xs tracking-wider uppercase px-4 py-2 border border-[var(--rule)] hover:border-[var(--ember)]"
            >
              {m} {lang === "zh" ? "分钟" : "min"}
            </button>
          ))}
        </div>
        <button
          onClick={() => setRunning((r) => !r)}
          className="font-body text-xs tracking-[0.3em] uppercase border border-[var(--ember)] px-8 py-3 ember-glow"
        >
          {running ? (lang === "zh" ? "暂停" : "Pause") : (lang === "zh" ? "开始" : "Begin")}
        </button>
      </div>
    </>
  );
}
