"use client";

import { ReactElement } from "react";
import { T, useLang } from "./lang";
import { TIMELINE, TLItem } from "./content";

/* Split a "A ↔ B" duality string into its two poles, robustly. */
function splitDuality(s: string): { a: string; b: string } {
  const parts = s.split("↔");
  return {
    a: (parts[0] ?? "").trim(),
    b: (parts[1] ?? "").trim(),
  };
}

interface NodeRowProps {
  item: TLItem;
  index: number;
  last: boolean;
}

function NodeRow({ item, index, last }: NodeRowProps): ReactElement {
  const { lang } = useLang();
  const { a, b } = splitDuality(item.duality[lang]);
  // zig-zag on desktop: even rows to the right of the spine, odd rows to the left.
  const flip = index % 2 === 1;

  return (
    <li
      className="rise-in relative md:grid md:grid-cols-[1fr_auto_1fr] md:items-center"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* desktop spacer column (the empty side opposite the card) */}
      <div className={`hidden md:block ${flip ? "md:order-3" : "md:order-1"}`} aria-hidden />

      {/* node on the spine */}
      <div className="md:order-2 absolute left-0 top-2 md:static md:flex md:justify-center">
        <span className="relative flex h-3.5 w-3.5 items-center justify-center md:mx-6">
          {last && (
            <span className="pulse absolute inline-flex h-6 w-6 rounded-full bg-gold-400/30" />
          )}
          <span
            className={`relative inline-flex h-3.5 w-3.5 rounded-full border ${
              last
                ? "pulse border-gold-300 bg-gold-400"
                : "border-gold-400/70 bg-gold-500"
            }`}
            style={{ boxShadow: "0 0 14px rgba(245,203,92,0.7)" }}
          />
        </span>
      </div>

      {/* card */}
      <div
        className={`panel ml-7 mb-10 rounded-xl p-5 md:ml-0 md:mb-12 ${
          flip ? "md:order-1 md:text-right" : "md:order-3 md:text-left"
        }`}
      >
        <div className="label-mono">
          <T v={item.era} />
        </div>

        {/* duality: two poles around the ↔ */}
        <div
          className={`mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 ${
            flip ? "md:justify-end" : "md:justify-start"
          }`}
        >
          <span className="display flux-text text-lg leading-tight">
            <span key={`${lang}-a`} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
              {a}
            </span>
          </span>
          <span className="font-mono text-base text-gold-300/80" aria-hidden>
            ↔
          </span>
          <span className="display plasm-text text-lg leading-tight">
            <span key={`${lang}-b`} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
              {b}
            </span>
          </span>
        </div>

        {/* synthesis / resolution */}
        <div
          className={`mt-4 flex items-start gap-2 ${
            flip ? "md:flex-row-reverse md:text-right" : "md:flex-row md:text-left"
          }`}
        >
          <span
            className={`mt-0.5 font-mono text-sm ${last ? "pulse" : ""} text-gold-400`}
            aria-hidden
          >
            ⊕
          </span>
          <div>
            <div className="label-mono text-ink-500/80" style={{ color: "rgba(155,124,255,0.85)" }}>
              <T v={{ en: last ? "Resolving →" : "Synthesis", zh: last ? "正在解析 →" : "综合" }} />
            </div>
            <p className="gold-text mt-1 text-[0.95rem] leading-snug">
              <T v={item.synthesis} />
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function DualityTimeline(): ReactElement {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-16">
      {/* intro caption */}
      <div className="rise-in mb-12 text-center">
        <div className="label-mono">
          <T v={{ en: "The pattern", zh: "那个模式" }} />
        </div>
        <h2 className="display spark-text mt-3 text-2xl leading-tight md:text-3xl">
          <T
            v={{
              en: "History is oppositions resolving into higher-order systems",
              zh: "历史，是对立不断消解为更高阶系统的过程",
            }}
          />
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-ink-300">
          <T
            v={{
              en: "Each era's central tension — one pole against another — was never won by either side. It was resolved into a synthesis that contained both. The pattern repeats, and we are now living inside the next four convergences.",
              zh: "每个时代的核心张力——一极对抗另一极——从来不曾由任何一方取胜。它消解为一种同时包含两者的综合。这一模式不断重复，而我们此刻，正生活在接下来的四场融合之内。",
            }}
          />
        </p>
        <div className="rule-gold mx-auto mt-6 h-px w-2/3" aria-hidden />
      </div>

      {/* timeline */}
      <div className="relative">
        {/* glowing vertical spine */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-[6px] w-px md:left-1/2 md:-translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(51,207,232,0.55) 6%, rgba(155,124,255,0.5) 30%, rgba(245,203,92,0.85) 55%, rgba(255,93,158,0.5) 86%, transparent)",
            boxShadow: "0 0 18px rgba(245,203,92,0.35)",
          }}
          aria-hidden
        />

        <ol className="relative">
          {TIMELINE.map((item, i) => (
            <NodeRow
              key={item.era.en}
              item={item}
              index={i}
              last={i === TIMELINE.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
