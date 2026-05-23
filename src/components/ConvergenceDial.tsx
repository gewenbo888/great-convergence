"use client";

import { useState } from "react";
import { useLang, T } from "./lang";
import { CONVERGENCES } from "./content";

/* The marquee interactive: pick one of the four great convergences, then slide
   between its two poles. A synthesis zone glows gold at the centre; the nearest
   spectrum stop is described live, and the higher-order synthesis is always shown. */

export default function ConvergenceDial() {
  const { lang } = useLang();
  const [ci, setCi] = useState(0);
  const [val, setVal] = useState(50); // 0..100

  const c = CONVERGENCES[ci];
  const pos = val / 100;

  // nearest spectrum stop
  let near = c.spectrum[0];
  let best = Infinity;
  for (const s of c.spectrum) {
    const d = Math.abs(s.pos - pos);
    if (d < best) {
      best = d;
      near = s;
    }
  }
  const synthZone = pos > 0.36 && pos < 0.64;

  return (
    <div className="panel rounded-2xl p-5 md:p-8">
      {/* convergence tabs */}
      <div className="flex flex-wrap gap-2">
        {CONVERGENCES.map((x, i) => (
          <button
            key={x.id}
            onClick={() => {
              setCi(i);
              setVal(50);
            }}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition ${
              i === ci
                ? "border-gold-500/60 bg-gold-500/10 text-gold-300"
                : "border-ink-100/10 text-ink-500 hover:border-gold-500/30 hover:text-gold-400"
            }`}
          >
            <span className="text-gold-400/70">{x.index}</span>
            <T v={x.name} />
          </button>
        ))}
      </div>

      {/* tension */}
      <p className="mt-6 max-w-3xl font-serif text-base leading-relaxed text-ink-200 md:text-lg">
        <T v={c.tension} />
      </p>

      {/* the dial */}
      <div className="mt-9">
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.poleAColor, boxShadow: `0 0 12px ${c.poleAColor}` }} />
            <span className="display text-lg" style={{ color: c.poleAColor }}>
              <T v={c.poleA} />
            </span>
          </div>
          <div className="text-center">
            <div className="label-mono">{synthZone ? (lang === "zh" ? "综合区" : "synthesis") : lang === "zh" ? "光谱" : "spectrum"}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="display text-lg" style={{ color: c.poleBColor }}>
              <T v={c.poleB} />
            </span>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.poleBColor, boxShadow: `0 0 12px ${c.poleBColor}` }} />
          </div>
        </div>

        {/* track */}
        <div className="relative mt-4 h-3 rounded-full" style={{ background: `linear-gradient(90deg, ${c.poleAColor}, #f5cb5c 50%, ${c.poleBColor})` }}>
          {/* synthesis glow band */}
          <div
            className={`pointer-events-none absolute top-1/2 h-7 -translate-y-1/2 rounded-full transition-opacity duration-300 ${synthZone ? "opacity-100" : "opacity-30"}`}
            style={{ left: "36%", width: "28%", background: "radial-gradient(ellipse at center, rgba(245,203,92,0.55), transparent 72%)" }}
          />
          {/* spectrum stop ticks */}
          {c.spectrum.map((s, i) => (
            <span
              key={i}
              className="absolute top-1/2 h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-void-950/60"
              style={{ left: `${s.pos * 100}%` }}
            />
          ))}
          {/* handle */}
          <span
            className="pointer-events-none absolute top-1/2 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-gold-300 bg-void-900 shadow-glow"
            style={{ left: `${val}%` }}
          >
            <span className="h-2 w-2 rounded-full bg-gold-400" />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          aria-label="convergence position"
          className="mt-2 h-6 w-full cursor-pointer appearance-none bg-transparent"
          style={{ accentColor: "#f5cb5c" }}
        />
      </div>

      {/* live readout */}
      <div className="mt-2 grid gap-4 md:grid-cols-2">
        <div key={`stop-${ci}-${near.label.en}`} className={`rounded-xl border p-5 lang-fade ${synthZone ? "border-gold-500/40 bg-gold-500/[0.06]" : "border-ink-100/10 bg-void-900/60"}`}>
          <div className="label-mono">{lang === "zh" ? "当前形态" : "current form"}</div>
          <div className={`display mt-2 text-xl ${synthZone ? "gold-text" : "text-ink-50"}`}>
            <T v={near.label} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-300">
            <T v={near.note} />
          </p>
        </div>

        <div className="rounded-xl border border-gold-500/25 bg-gradient-to-br from-gold-500/[0.08] to-transparent p-5">
          <div className="label-mono">{lang === "zh" ? "涌现的综合" : "the emergent synthesis"}</div>
          <div className="display mt-2 text-xl gold-text">
            <T v={c.synthesis} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-200">
            <T v={c.synthDesc} />
          </p>
        </div>
      </div>
    </div>
  );
}
