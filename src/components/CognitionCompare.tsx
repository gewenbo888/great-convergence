"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { COGNITION } from "./content";
import type { CogRow } from "./content";

/* The Great Convergence — Cognition comparison instrument.
   Renders the six COGNITION rows as a ledger of two minds (cyan human · rose AI)
   leaning toward a gold convergence note. A faint vertical gold seam runs down the
   center dimension column to suggest the two poles meeting. */

const POLE = {
  human: { dot: "#33cfe8", glow: "rgba(51,207,232,0.45)" },
  ai: { dot: "#ff5d9e", glow: "rgba(255,93,158,0.45)" },
  gold: { dot: "#f5cb5c" },
} as const;

function LegendDot({ color, glow }: { color: string; glow?: string }) {
  return (
    <span
      aria-hidden
      className="inline-block h-2 w-2 shrink-0 rounded-full pulse"
      style={{ background: color, boxShadow: glow ? `0 0 10px ${glow}` : undefined }}
    />
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[0.62rem] tracking-[0.18em] text-ink-300">
      <span className="flex items-center gap-2">
        <LegendDot color={POLE.human.dot} glow={POLE.human.glow} />
        <T v={{ en: "HUMAN", zh: "人类" }} className="flux-text" />
      </span>
      <span className="flex items-center gap-2">
        <LegendDot color={POLE.ai.dot} glow={POLE.ai.glow} />
        <T v={{ en: "AI", zh: "人工" }} className="plasm-text" />
      </span>
      <span className="flex items-center gap-2">
        <span aria-hidden className="text-base leading-none gold-text">⊕</span>
        <T v={{ en: "CONVERGENCE", zh: "融合" }} className="gold-text" />
      </span>
    </div>
  );
}

/* the faint vertical gold gradient seam threaded down the center dim column */
function Seam() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 md:block"
      style={{
        background:
          "linear-gradient(180deg, transparent, rgba(51,207,232,0.28) 12%, rgba(245,203,92,0.55) 50%, rgba(255,93,158,0.28) 88%, transparent)",
      }}
    />
  );
}

function CogBand({ row, index }: { row: CogRow; index: number }) {
  const { lang } = useLang();
  return (
    <div
      className="panel rounded-2xl px-5 py-5 sm:px-7 sm:py-6 rise-in"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* human | dim | ai */}
      <div className="grid grid-cols-1 items-center gap-x-6 gap-y-4 md:grid-cols-[1fr_auto_1fr]">
        {/* HUMAN pole — cyan, right-aligned on desktop */}
        <div className="order-2 flex items-start gap-2 md:order-1 md:justify-end md:text-right">
          <LegendDot color={POLE.human.dot} glow={POLE.human.glow} />
          <p className="flux-text text-[0.96rem] leading-relaxed">
            <T v={row.human} />
          </p>
        </div>

        {/* DIM label — gold mono, centered narrow column */}
        <div className="order-1 flex flex-col items-center justify-center md:order-2 md:min-w-[7.5rem] md:px-2">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gold-400">
            {String(index + 1).padStart(2, "0")}
          </span>
          <T
            v={row.dim}
            className={`display mt-1 text-center text-sm uppercase tracking-[0.06em] text-gold-300 ${
              lang === "zh" ? "tracking-normal" : ""
            }`}
          />
          <span aria-hidden className="mt-1 block h-px w-8 rule-gold" />
        </div>

        {/* AI pole — rose, left-aligned on desktop */}
        <div className="order-3 flex items-start gap-2 md:order-3 md:justify-start md:text-left">
          <LegendDot color={POLE.ai.dot} glow={POLE.ai.glow} />
          <p className="plasm-text text-[0.96rem] leading-relaxed">
            <T v={row.ai} />
          </p>
        </div>
      </div>

      {/* convergence sub-row — full width, gold */}
      <div className="mt-5 flex items-start gap-2.5 border-t border-gold-500/10 pt-4">
        <span aria-hidden className="mt-px shrink-0 text-base leading-none gold-text">
          ⊕
        </span>
        <p className="text-[0.88rem] leading-relaxed text-gold-300/90">
          <T v={row.converge} />
        </p>
      </div>
    </div>
  );
}

export default function CognitionCompare() {
  const [active, setActive] = useState<number | null>(null);
  // `active` is reserved for future row emphasis; touch it to keep state meaningful
  void active;

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* eyebrow */}
      <div className="mb-3 text-center">
        <span className="label-mono">
          <T v={{ en: "HUMAN MIND ⟷ ARTIFICIAL MIND", zh: "人类心智 ⟷ 人工心智" }} />
        </span>
      </div>

      <div className="mb-8 flex justify-center">
        <Legend />
      </div>

      {/* the ledger — relative wrapper carries the center seam */}
      <div
        className="relative flex flex-col gap-5"
        onMouseLeave={() => setActive(null)}
      >
        <Seam />
        {COGNITION.map((row, i) => (
          <div key={row.dim.en} onMouseEnter={() => setActive(i)}>
            <CogBand row={row} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
