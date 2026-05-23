"use client";

import { useId } from "react";
import { T, useLang, type Bi } from "./lang";
import { REALITY_FUSE } from "./content";

/* ───────────────────────── helpers ───────────────────────── */

/** A small bidirectional "stitch" connector: an animated dashed line flowing
 *  left→right (sense → model) over one flowing right→left (model → act),
 *  with the bridge label riding on top at the gold centre. */
function Stitch({ bridge }: { bridge: Bi }) {
  const id = useId();
  const sense = `sense-${id}`;
  const act = `act-${id}`;
  return (
    <div className="relative flex w-full items-center justify-center px-1 py-2 md:px-0">
      <svg
        viewBox="0 0 100 28"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          {/* cyan → gold → rose, the physical-to-digital sweep */}
          <linearGradient id={sense} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#33cfe8" />
            <stop offset="50%" stopColor="#f5cb5c" />
            <stop offset="100%" stopColor="#ff5d9e" />
          </linearGradient>
          <linearGradient id={act} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff5d9e" />
            <stop offset="50%" stopColor="#f5cb5c" />
            <stop offset="100%" stopColor="#33cfe8" />
          </linearGradient>
        </defs>
        {/* base rail */}
        <line
          x1="2"
          y1="14"
          x2="98"
          y2="14"
          stroke="rgba(245,203,92,0.16)"
          strokeWidth="0.6"
        />
        {/* sense → model: flows physical → digital (left → right) */}
        <line
          x1="2"
          y1="11"
          x2="98"
          y2="11"
          stroke={`url(#${sense})`}
          strokeWidth="1.1"
          strokeLinecap="round"
          className="flow"
        />
        {/* model → act: flows digital → physical (right → left) */}
        <line
          x1="98"
          y1="17"
          x2="2"
          y2="17"
          stroke={`url(#${act})`}
          strokeWidth="1.1"
          strokeLinecap="round"
          className="flow"
        />
        {/* the gold "knot" of the stitch — sensors meet actuators */}
        <circle cx="50" cy="14" r="2.6" fill="#f5cb5c" className="breathe" />
        <circle cx="50" cy="14" r="1.2" fill="#04040a" />
      </svg>

      {/* bridge label riding on the centre of the stitch */}
      <span className="relative z-10 rounded-full border border-gold-500/30 bg-void-950/85 px-2.5 py-1 text-center font-mono text-[0.6rem] leading-tight tracking-[0.12em] text-gold-300 backdrop-blur-sm">
        <T v={bridge} />
      </span>
    </div>
  );
}

/** Physical (cyan) / digital (rose) pole cell. */
function PoleCell({
  value,
  side,
}: {
  value: Bi;
  side: "phys" | "digital";
}) {
  const flux = side === "phys";
  return (
    <div
      className={`panel ${flux ? "panel-flux" : "panel-plasm"} flex items-center rounded-xl px-3.5 py-3 ${
        flux ? "md:justify-end md:text-right" : "md:justify-start md:text-left"
      } justify-center text-center`}
    >
      <span
        className={`display text-sm leading-snug sm:text-base ${
          flux ? "flux-text" : "plasm-text"
        }`}
      >
        <T v={value} />
      </span>
    </div>
  );
}

/* ───────────────────────── loop chips ───────────────────────── */

const LOOP: Bi[] = [
  { en: "sense", zh: "感知" },
  { en: "model", zh: "建模" },
  { en: "decide", zh: "决策" },
  { en: "act", zh: "执行" },
  { en: "sense", zh: "感知" },
];

const CAPTION: Bi = {
  en: "When every object carries a digital twin and every model can actuate the world, the boundary dissolves — reality becomes one closed loop.",
  zh: "当每个物体都拥有数字孪生、每个模型都能驱动世界，边界便消融——现实成为一个闭环。",
};

/* ───────────────────────── component ───────────────────────── */

export default function RealityFuse() {
  const { lang } = useLang();

  const headers: { label: Bi; cls: string }[] = [
    {
      label: { en: "Physical · 物理 — atoms", zh: "物理 · Physical — 原子" },
      cls: "flux-text",
    },
    {
      label: {
        en: "The stitch · 缝合 — sensors ⇄ actuators",
        zh: "缝合 · The stitch — 传感器 ⇄ 执行器",
      },
      cls: "gold-text",
    },
    {
      label: { en: "Digital · 数字 — bits", zh: "数字 · Digital — 比特" },
      cls: "plasm-text",
    },
  ];

  return (
    <div className="w-full">
      {/* column headers — only on desktop, where the 3-col grid reads as columns */}
      <div className="mb-4 hidden grid-cols-[1fr_minmax(8rem,1.1fr)_1fr] items-end gap-3 md:grid">
        {headers.map((h, i) => (
          <div
            key={i}
            className={`label-mono ${h.cls} ${
              i === 0 ? "text-right" : i === 2 ? "text-left" : "text-center"
            }`}
          >
            <T v={h.label} />
          </div>
        ))}
      </div>

      {/* the six fusion rows */}
      <div className="flex flex-col gap-3">
        {REALITY_FUSE.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-1 items-stretch gap-2 md:grid-cols-[1fr_minmax(8rem,1.1fr)_1fr] md:gap-3"
          >
            {/* mobile-only mini header for the physical pole */}
            <div className="label-mono flux-text mb-0.5 md:hidden">
              <T
                v={{ en: "Physical · atoms", zh: "物理 · 原子" }}
              />
            </div>
            <PoleCell value={row.phys} side="phys" />

            <Stitch bridge={row.bridge} />

            {/* mobile-only mini header for the digital pole */}
            <div className="label-mono plasm-text mb-0.5 mt-1 md:hidden">
              <T v={{ en: "Digital · bits", zh: "数字 · 比特" }} />
            </div>
            <PoleCell value={row.digital} side="digital" />
          </div>
        ))}
      </div>

      {/* the gold rule between rows and the closed-loop caption */}
      <div className="rule-gold mx-auto mt-8 mb-6 h-px w-2/3" />

      {/* closed feedback loop: sense → model → decide → act → sense */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2">
        {LOOP.map((step, i) => {
          const last = i === LOOP.length - 1;
          return (
            <span key={i} className="flex items-center gap-x-1.5">
              <span
                className={`pulse rounded-full border px-3 py-1 font-mono text-[0.62rem] tracking-[0.1em] ${
                  last
                    ? "border-flux-500/40 text-flux-400"
                    : "border-gold-500/30 text-gold-300"
                }`}
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                <T v={step} />
              </span>
              {!last && (
                <span aria-hidden="true" className="text-gold-500/60">
                  →
                </span>
              )}
            </span>
          );
        })}
        {/* loop-closing arrow back to the start */}
        <span aria-hidden="true" className="ml-1 text-flux-400/70 breathe">
          ↺
        </span>
      </div>

      {/* bilingual closing caption */}
      <p
        key={lang}
        className={`lang-fade mx-auto max-w-2xl text-center text-sm leading-relaxed text-ink-300 ${
          lang === "zh" ? "zh" : ""
        }`}
      >
        {CAPTION[lang]}{" "}
        <span className="spark-text font-mono text-[0.72rem] tracking-wide">
          sense → model → decide → act → sense
        </span>
      </p>
    </div>
  );
}
