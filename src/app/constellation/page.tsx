"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { THINKERS } from "@/data/thinkers";
import { useMemo, useState } from "react";
import Link from "next/link";

export default function ConstellationPage() {
  const { lang } = useApp();
  const [hover, setHover] = useState<string | null>(null);

  // Lay thinkers along an arc colored by era
  const positions = useMemo(() => {
    const eras = ["ancient", "classical", "medieval", "renaissance", "modern", "contemporary"];
    const byEra: Record<string, typeof THINKERS> = {};
    eras.forEach((e) => (byEra[e] = THINKERS.filter((t) => t.era === e)));
    const out: { id: string; x: number; y: number }[] = [];
    eras.forEach((era, eIdx) => {
      const list = byEra[era];
      list.forEach((th, i) => {
        const cx = (eIdx + 0.5) / eras.length;
        const seed = (th.id.charCodeAt(0) + th.id.charCodeAt(1)) % 100;
        const jitterX = ((seed * 13) % 80) / 80 - 0.5;
        const jitterY = ((seed * 29) % 80) / 80 - 0.5;
        out.push({
          id: th.id,
          x: cx + jitterX * 0.06,
          y: 0.18 + (i / Math.max(list.length - 1, 1)) * 0.7 + jitterY * 0.04,
        });
      });
    });
    return out;
  }, []);

  const lines = useMemo(() => {
    const out: { from: string; to: string }[] = [];
    THINKERS.forEach((th) => th.influenced.forEach((inf) => out.push({ from: th.id, to: inf })));
    return out;
  }, []);

  const posMap: Record<string, { x: number; y: number }> = Object.fromEntries(
    positions.map((p) => [p.id, { x: p.x, y: p.y }])
  );

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "V · The Connection Constellation", zh: "V · 连结星图" }}
        title={{ en: "Ideas have lineages.", zh: "思想——是有家谱的。" }}
        blurb={{
          en: "Each light is a thinker. Each line is an influence. Hover to see who reached forward to whom.",
          zh: "每一点光——是一位思想者。每一线——是一份影响。把光标停在一处——看是谁伸手够到了谁。",
        }}
      />
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-6 mb-6 font-body text-[10px] tracking-[0.25em] uppercase text-[var(--ink-soft)]">
          {["Ancient", "Classical", "Medieval", "Renaissance", "Modern", "Contemporary"].map((e, i) => (
            <div key={e} className="text-center">
              {lang === "zh" ? ["上古","古典","中世纪","文艺复兴","现代","当代"][i] : e}
            </div>
          ))}
        </div>

        <div className="relative w-full aspect-[16/9] bg-[var(--bg-alt)]/40 border border-[var(--rule)] overflow-hidden">
          {/* svg lines */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            {lines.map((ln, i) => {
              const a = posMap[ln.from], b = posMap[ln.to];
              if (!a || !b) return null;
              const isActive = hover === ln.from || hover === ln.to;
              return (
                <line
                  key={i}
                  x1={a.x * 100}
                  y1={a.y * 100}
                  x2={b.x * 100}
                  y2={b.y * 100}
                  stroke="currentColor"
                  className={isActive ? "text-[var(--ember)]" : "text-[var(--ink-soft)]"}
                  strokeWidth={isActive ? 0.4 : 0.15}
                  opacity={isActive ? 0.9 : 0.25}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {/* nodes */}
          {positions.map((p) => {
            const th = THINKERS.find((x) => x.id === p.id)!;
            const isHover = hover === p.id;
            return (
              <Link
                key={p.id}
                href={`/wisdom/${p.id}`}
                onMouseEnter={() => setHover(p.id)}
                onMouseLeave={() => setHover(null)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
              >
                <span
                  className={`block rounded-full transition-all ${
                    isHover ? "ember-glow w-3 h-3" : "w-2 h-2"
                  }`}
                  style={{
                    background: "var(--ember)",
                    boxShadow: isHover ? "0 0 18px var(--ember)" : "0 0 6px var(--ember)",
                  }}
                />
                <span
                  className={`absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap font-body text-[10px] tracking-wider ${
                    isHover ? "opacity-100" : "opacity-50"
                  } transition-opacity`}
                >
                  {t(th.name, lang)}
                </span>
              </Link>
            );
          })}
        </div>

        <p className="mt-6 font-body text-sm text-[var(--ink-soft)]">
          {lang === "zh"
            ? "提示：把光标停在某一点——只看与它有承传关系的连线。点击进入思想家页。"
            : "Hover any node to isolate its influence lines. Click to open the thinker."}
        </p>
      </div>
    </>
  );
}
