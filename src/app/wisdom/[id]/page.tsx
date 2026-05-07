"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import QuoteCard from "@/components/QuoteCard";
import { THINKER_BY_ID, THINKERS } from "@/data/thinkers";
import { quotesByAuthor } from "@/data/quotes";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";

export default function ThinkerPage() {
  const { lang } = useApp();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const th = id ? THINKER_BY_ID[id] : undefined;
  if (!th) return notFound();

  const quotes = quotesByAuthor(th.id);
  const influences = th.influenced
    .map((i) => THINKERS.find((x) => x.id === i))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <SectionHeader
        eyebrow={{ en: `Thinker · ${th.years.en}`, zh: `思想家 · ${th.years.zh}` }}
        title={th.name}
        blurb={th.bio}
      />

      <div className="max-w-4xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-10 mb-16">
        <aside className="space-y-6">
          <div>
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-2">
              {lang === "zh" ? "时代" : "Era"}
            </div>
            <div className="font-display text-lg">{t(th.region, lang)}</div>
            <div className="font-body text-[11px] text-[var(--ink-soft)] mt-1">{t(th.years, lang)}</div>
          </div>
          <div>
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-2">
              {lang === "zh" ? "推荐阅读" : "Reading"}
            </div>
            <ul className="space-y-1 font-body text-sm">
              {th.reading.map((r, i) => (
                <li key={i}>{t(r, lang)}</li>
              ))}
            </ul>
          </div>
          {influences.length > 0 && (
            <div>
              <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-2">
                {lang === "zh" ? "影响过" : "Influenced"}
              </div>
              <ul className="space-y-1 font-body text-sm">
                {influences.map((i) => (
                  <li key={i.id}>
                    <Link href={`/wisdom/${i.id}`} className="hover:text-[var(--ember)]">
                      {t(i.name, lang)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <div className="md:col-span-2 space-y-6">
          <div>
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-3">
              {lang === "zh" ? "贡献" : "Contributions"}
            </div>
            <ul className="space-y-2 font-display text-lg">
              {th.contributions.map((c, i) => (
                <li key={i} className="pl-4 border-l border-[var(--rule)]">
                  {t(c, lang)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-24">
        <div className="dotted-rule mb-10" />
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ember)] mb-6">
          {lang === "zh" ? "传世之言" : "Words that traveled"}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {quotes.map((q) => (
            <QuoteCard key={q.id} q={q} dense />
          ))}
        </div>
      </div>
    </>
  );
}
