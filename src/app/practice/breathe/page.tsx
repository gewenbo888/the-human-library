"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";

const PHASES = ["inhale", "hold", "exhale", "hold"] as const;

export default function BreathePage() {
  const { lang } = useApp();
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<(typeof PHASES)[number]>("inhale");
  const [t, setT] = useState(4);

  useEffect(() => {
    if (!running) return;
    if (t === 0) {
      const idx = PHASES.indexOf(phase);
      setPhase(PHASES[(idx + 1) % PHASES.length]);
      setT(4);
      return;
    }
    const id = setTimeout(() => setT((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [running, t, phase]);

  const phaseLabel = {
    inhale: lang === "zh" ? "吸气" : "Inhale",
    hold:   lang === "zh" ? "屏息" : "Hold",
    exhale: lang === "zh" ? "呼气" : "Exhale",
  }[phase === "hold" && PHASES.indexOf(phase) === 3 ? "hold" : phase];

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "VI · Breath", zh: "VI · 呼吸" }}
        title={{ en: "Box breathing — 4·4·4·4", zh: "盒式呼吸 4·4·4·4" }}
      />
      <div className="max-w-2xl mx-auto px-4 md:px-8 pb-24 flex flex-col items-center gap-10">
        <div
          className={`relative w-64 h-64 rounded-full border border-[var(--rule)] flex items-center justify-center transition-transform duration-1000 ease-in-out`}
          style={{
            transform: running
              ? phase === "inhale"
                ? "scale(1.25)"
                : phase === "exhale"
                ? "scale(0.85)"
                : "scale(1.05)"
              : "scale(1)",
          }}
        >
          <span className="absolute inset-0 candle-aura rounded-full" />
          <div className="relative text-center">
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-2">
              {phaseLabel}
            </div>
            <div className="font-display text-7xl text-[var(--ember)]">{t}</div>
          </div>
        </div>
        <button
          onClick={() => {
            setRunning((r) => !r);
            setPhase("inhale");
            setT(4);
          }}
          className="font-body text-xs tracking-[0.3em] uppercase border border-[var(--ember)] px-8 py-3 ember-glow"
        >
          {running ? (lang === "zh" ? "暂停" : "Pause") : (lang === "zh" ? "开始" : "Begin")}
        </button>
      </div>
    </>
  );
}
