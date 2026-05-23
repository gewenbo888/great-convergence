"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang, type Bi } from "./lang";
import { PLANETARY_NET, type NetNode } from "./content";

/* ───────────────────────────── colour map by kind ─────────────────────────────
   core → gold, human → flux/cyan, ai → plasm/rose, infra → iris/violet */
type Kind = NetNode["kind"];

const KIND_COLOR: Record<Kind, string> = {
  core: "#f5cb5c",
  human: "#33cfe8",
  ai: "#ff5d9e",
  infra: "#9b7cff",
};

interface LegendItem {
  kind: Exclude<Kind, never>;
  label: Bi;
}

const LEGEND: LegendItem[] = [
  { kind: "human", label: { en: "Human institutions", zh: "人类制度" } },
  { kind: "ai", label: { en: "AI systems", zh: "AI 系统" } },
  { kind: "infra", label: { en: "Infrastructure", zh: "基础设施" } },
  { kind: "core", label: { en: "Coordination core", zh: "协调核心" } },
];

const CAPTION: Bi = {
  en: "Three engines coordinate a billion choices — markets for discovery, plans for floors, and code for the flows between — meeting at a planetary core, with human deliberation holding the values.",
  zh: "三台引擎协调十亿个选择——市场用于发现、计划用于托底、代码用于其间的流动——汇聚于一个行星核心，由人类的审议守住价值。",
};

/** links to animate as flowing dashed strokes (information routing inward). */
const FLOW_LINKS = new Set<string>([
  "core|markets",
  "core|models",
  "core|sensors",
  "core|people",
  "core|energy",
]);

const linkKey = (a: string, b: string): string => `${a}|${b}`;

export default function PlanetaryNetwork() {
  const { lang } = useLang();
  const { nodes, links } = PLANETARY_NET;

  // id → node lookup
  const byId: Record<string, NetNode> = {};
  for (const n of nodes) byId[n.id] = n;

  // gentle vertical bob per node (subtle sin offset), driven by a single rAF.
  const [phase, setPhase] = useState<number>(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      setPhase((now - start) / 1000);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // per-node bob amplitude/offset; core stays still (it breathes via CSS instead).
  const bob = (n: NetNode): number => {
    if (n.kind === "core") return 0;
    const seed = n.id.charCodeAt(0) + n.id.length;
    return Math.sin(phase * 0.6 + seed) * 0.9; // ±0.9 units in the 0..100 space
  };

  const nodeRadius = (kind: Kind): number => (kind === "core" ? 4.6 : 2.6);
  const haloRadius = (kind: Kind): number => (kind === "core" ? 11 : 6.4);

  return (
    <div className="w-full">
      {/* graph + overlaid HTML labels */}
      <div className="relative mx-auto w-full max-w-3xl">
        <svg
          viewBox="0 0 100 100"
          width="100%"
          className="block h-auto w-full"
          role="img"
          aria-label="Planetary coordination network"
          style={{ overflow: "visible" }}
        >
          <defs>
            <radialGradient id="pn-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe09a" stopOpacity={0.55} />
              <stop offset="55%" stopColor="#f5cb5c" stopOpacity={0.16} />
              <stop offset="100%" stopColor="#f5cb5c" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* links — drawn beneath the nodes */}
          <g>
            {links.map(([from, to]) => {
              const a = byId[from];
              const b = byId[to];
              if (!a || !b) return null;
              const y1 = a.y + bob(a);
              const y2 = b.y + bob(b);
              const key = linkKey(from, to);
              const isFlow = FLOW_LINKS.has(key);
              return (
                <line
                  key={key}
                  x1={a.x}
                  y1={y1}
                  x2={b.x}
                  y2={y2}
                  stroke="#f5cb5c"
                  strokeWidth={isFlow ? 0.42 : 0.3}
                  strokeOpacity={isFlow ? 0.5 : 0.16}
                  strokeLinecap="round"
                  className={isFlow ? "flow" : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>

          {/* nodes — halo behind, circle on top */}
          <g>
            {nodes.map((n) => {
              const cy = n.y + bob(n);
              const color = KIND_COLOR[n.kind];
              const isCore = n.kind === "core";
              return (
                <g key={n.id}>
                  {isCore ? (
                    <circle
                      cx={n.x}
                      cy={cy}
                      r={haloRadius(n.kind)}
                      fill="url(#pn-core-glow)"
                      className="breathe"
                    />
                  ) : (
                    <circle
                      cx={n.x}
                      cy={cy}
                      r={haloRadius(n.kind)}
                      fill={color}
                      fillOpacity={0.12}
                    />
                  )}
                  <circle
                    cx={n.x}
                    cy={cy}
                    r={nodeRadius(n.kind)}
                    fill={color}
                    stroke={isCore ? "#ffe09a" : color}
                    strokeOpacity={isCore ? 0.85 : 0.4}
                    strokeWidth={isCore ? 0.6 : 0.4}
                    className={isCore ? "breathe" : "pulse"}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </g>
        </svg>

        {/* HTML labels positioned over the SVG by percentage */}
        {nodes.map((n) => {
          const color = KIND_COLOR[n.kind];
          const isCore = n.kind === "core";
          const cy = n.y + bob(n);
          return (
            <div
              key={n.id}
              className="pointer-events-none absolute select-none whitespace-nowrap text-center"
              style={{
                left: `${n.x}%`,
                top: `${cy}%`,
                transform: `translate(-50%, ${isCore ? "-50%" : "-180%"})`,
              }}
            >
              <span
                key={lang}
                className={`lang-fade inline-block font-mono leading-tight ${
                  lang === "zh" ? "zh" : ""
                } ${isCore ? "display text-[0.62rem] sm:text-xs" : "text-[0.5rem] sm:text-[0.6rem]"}`}
                style={{
                  color: isCore ? "#ffe09a" : color,
                  textShadow: "0 0 10px rgba(4,4,10,0.95), 0 0 4px rgba(4,4,10,0.95)",
                }}
              >
                {n.label[lang]}
              </span>
            </div>
          );
        })}
      </div>

      {/* legend */}
      <ul className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
        {LEGEND.map((item) => (
          <li key={item.kind} className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              style={{
                backgroundColor: KIND_COLOR[item.kind],
                boxShadow: `0 0 10px ${KIND_COLOR[item.kind]}`,
              }}
              aria-hidden
            />
            <T
              v={item.label}
              className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-300"
            />
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-5 h-px max-w-md rule-gold" />

      {/* caption */}
      <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-ink-300">
        <T v={CAPTION} />
      </p>
    </div>
  );
}
