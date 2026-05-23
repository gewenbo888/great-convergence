"use client";

import { useMemo } from "react";
import { T, useLang } from "./lang";
import { INFO_LAYERS, type InfoLayer } from "./content";

/* ───────────────────────────── helpers ───────────────────────────── */

/** Append an alpha channel to a 6-digit hex color. */
function withAlpha(hex: string, alpha: number): string {
  const a = Math.round(Math.max(0, Math.min(1, alpha)) * 255)
    .toString(16)
    .padStart(2, "0");
  return `${hex}${a}`;
}

interface Mote {
  left: number; // % across the rail
  size: number; // px
  duration: number; // s
  delay: number; // s
  color: string;
}

/* ───────────────────────────── component ───────────────────────────── */

export default function InfoFlow() {
  const { lang } = useLang();

  // Base → top: Spacetime at the bottom, Blockchain & Coordination at the top.
  const bands: InfoLayer[] = useMemo(() => [...INFO_LAYERS].reverse(), []);

  // Modest, stable set of drifting information particles for the rail.
  const motes: Mote[] = useMemo(() => {
    // Deterministic pseudo-random so positions are stable across renders.
    let seed = 0x2f6e2b1;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    const palette = ["#33cfe8", "#9b7cff", "#f5cb5c", "#ffe09a", "#ff93c2"];
    return Array.from({ length: 14 }, () => ({
      left: 18 + rnd() * 64,
      size: 2 + rnd() * 3,
      duration: 6 + rnd() * 6,
      delay: rnd() * 8,
      color: palette[Math.floor(rnd() * palette.length)],
    }));
  }, []);

  return (
    <section className="relative w-full" aria-label="Information substrate stack">
      {/* header */}
      <div className="mb-6">
        <span className="label-mono">
          <T v={{ en: "Section 06 · the common substrate", zh: "第六节 · 共同的基质" }} />
        </span>
        <h3 className="display mt-3 text-2xl text-ink-50 sm:text-3xl">
          <T v={{ en: "One substrate, seven costumes", zh: "同一基质，七重戏服" }} />
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-300 sm:text-base">
          <T
            v={{
              en: "The same operation — storing, transmitting, transforming information — recurs at every layer of reality. Watch one thread of information rise through all seven.",
              zh: "同一种操作——存储、传输、变换信息——在现实的每一层重复出现。看一缕信息穿越全部七层向上流动。",
            }}
          />
        </p>
      </div>

      {/* layout: information rail (left) + layer ladder (right) */}
      <div className="grid grid-cols-[auto_1fr] gap-3 sm:gap-5">
        {/* ── continuous INFORMATION rail ── */}
        <div className="relative flex w-16 flex-col items-center sm:w-24">
          {/* vertical line spine */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(245,203,92,0.55) 8%, rgba(155,124,255,0.5) 50%, rgba(51,207,232,0.55) 92%, transparent)",
            }}
            aria-hidden
          />

          {/* drifting information particles spanning the whole stack */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {motes.map((m, i) => (
              <span
                key={i}
                className="drift absolute bottom-0 rounded-full"
                style={{
                  left: `${m.left}%`,
                  width: m.size,
                  height: m.size,
                  background: m.color,
                  boxShadow: `0 0 ${m.size * 3}px ${withAlpha(m.color, 0.55)}`,
                  animationDuration: `${m.duration}s`,
                  animationDelay: `${m.delay}s`,
                }}
                aria-hidden
              />
            ))}
          </div>

          {/* vertical rail label */}
          <div
            className="label-mono pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
            style={{
              transform: "translate(-50%, -50%) rotate(-90deg)",
              transformOrigin: "center",
            }}
            aria-hidden
          >
            {lang === "zh" ? "信息 · 单一线索" : "INFORMATION · ONE THREAD"}
          </div>
        </div>

        {/* ── layer ladder ── */}
        <ol className="flex flex-col">
          {/* top axis label */}
          <li className="mb-2 flex items-center justify-between gap-3">
            <span className="label-mono text-ink-500">
              <T v={{ en: "↑ higher-order coordination", zh: "↑ 更高阶的协调" }} />
            </span>
          </li>

          {bands.map((layer, i) => {
            const color = layer.color;
            return (
              <li key={layer.name.en}>
                <div
                  className="panel rise-in group relative flex items-stretch gap-4 rounded-lg p-4 sm:p-5"
                  style={{
                    borderColor: withAlpha(color, 0.22),
                    background: `linear-gradient(100deg, ${withAlpha(color, 0.1)}, rgba(7,7,16,0.92) 62%)`,
                    animationDelay: `${i * 0.06}s`,
                  }}
                >
                  {/* left swatch / glyph tinted by the layer color */}
                  <div className="flex shrink-0 flex-col items-center justify-center">
                    <span
                      className="breathe relative flex h-11 w-11 items-center justify-center rounded-md sm:h-12 sm:w-12"
                      style={{
                        background: withAlpha(color, 0.14),
                        border: `1px solid ${withAlpha(color, 0.55)}`,
                        boxShadow: `0 0 26px -8px ${withAlpha(color, 0.8)}`,
                      }}
                      aria-hidden
                    >
                      {/* simple "information node" glyph in the layer color */}
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6"
                        fill="none"
                        stroke={color}
                        strokeWidth={1.4}
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="2.4" fill={color} stroke="none" />
                        <circle cx="12" cy="12" r="7.2" opacity={0.55} />
                        <line x1="12" y1="1.6" x2="12" y2="4.8" />
                        <line x1="12" y1="19.2" x2="12" y2="22.4" />
                        <line x1="1.6" y1="12" x2="4.8" y2="12" />
                        <line x1="19.2" y1="12" x2="22.4" y2="12" />
                      </svg>
                    </span>
                  </div>

                  {/* layer name + description */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4
                        className="display text-base leading-tight sm:text-lg"
                        style={{ color }}
                      >
                        <T v={layer.name} />
                      </h4>
                      <span
                        className="label-mono shrink-0 tabular-nums"
                        style={{ color: withAlpha(color, 0.85) }}
                      >
                        {String(bands.length - i).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-300">
                      <T v={layer.desc} />
                    </p>
                  </div>
                </div>

                {/* thin separator between bands (not after the last one) */}
                {i < bands.length - 1 && (
                  <div className="rule-gold mx-2 my-2 h-px opacity-60" aria-hidden />
                )}
              </li>
            );
          })}

          {/* base axis label */}
          <li className="mt-2 flex items-center justify-between gap-3">
            <span className="label-mono text-ink-500">
              <T v={{ en: "↓ physical foundation", zh: "↓ 物理根基" }} />
            </span>
          </li>
        </ol>
      </div>

      {/* bilingual thesis caption */}
      <figure className="panel mt-7 rounded-lg border-l-2 p-5" style={{ borderLeftColor: "#f5cb5c" }}>
        <blockquote className="text-sm leading-relaxed text-ink-100 sm:text-base">
          <T
            v={{
              en: "Matter, mind, money and spacetime may all be information processing wearing different costumes — bits are the thread that lets a physicist, a neuroscientist and an economist recognise the same mathematics.",
              zh: "物质、心智、货币与时空，或许都是穿着不同戏服的信息处理——比特，是那条让物理学家、神经科学家与经济学家在彼此工作中认出相同数学的线索。",
            }}
          />
        </blockquote>
      </figure>
    </section>
  );
}
