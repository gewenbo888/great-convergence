"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { UNIFICATION } from "./content";

/* ─────────────────────────────────────────────────────────────────────────
   SpacetimeQuantum — physics centerpiece for "The Great Convergence".
   LEFT  : smooth cyan spacetime grid, warped toward a central gravity well.
   RIGHT : rose quantum probability cloud — pulsing rings & twinkling dots.
   CENTER: a breathing gold core where geometry meets information.
   ───────────────────────────────────────────────────────────────────────── */

const VW = 800;
const VH = 360;
const CX = VW / 2; // gravity-well / core center x
const CY = VH / 2; // center y

/* Warp a point toward the gravity well (rubber-sheet dip).
   Points near the well are pulled inward and downward, producing the
   characteristic funnel curvature. Strength falls off with distance. */
function warp(x: number, y: number): { x: number; y: number } {
  const dx = x - CX;
  const dy = y - CY;
  const d = Math.sqrt(dx * dx + dy * dy);
  const R = 250; // influence radius of the well
  if (d >= R) return { x, y };
  // smooth falloff 0..1, strongest at center
  const f = Math.pow(1 - d / R, 1.9);
  const pull = 78; // max inward pull
  const sag = 46; // downward sag of the sheet
  const inv = d === 0 ? 0 : 1 / d;
  return {
    x: x - dx * inv * pull * f,
    y: y - dy * inv * pull * f * 0.55 + sag * f,
  };
}

/* Build a smooth polyline path through warped sample points. */
function curvePath(samples: { x: number; y: number }[]): string {
  if (samples.length === 0) return "";
  const pts = samples.map((p) => warp(p.x, p.y));
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const mx = (prev.x + cur.x) / 2;
    const my = (prev.y + cur.y) / 2;
    d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

type Quantum = {
  cx: number;
  cy: number;
  r: number;
  delay: number;
  dur: number;
  ring: boolean;
};

export default function SpacetimeQuantum() {
  const { lang } = useLang();
  const rafRef = useRef<number | null>(null);
  const [t, setT] = useState(0);

  /* ── Spacetime grid (left half), warped ── */
  const grid = useMemo(() => {
    const lines: string[] = [];
    // vertical lines spanning full canvas; left lines stay straight,
    // ones approaching center bend into the well.
    const xStep = 40;
    for (let gx = 40; gx <= VW - 40; gx += xStep) {
      const samples: { x: number; y: number }[] = [];
      for (let gy = 20; gy <= VH - 20; gy += 14) samples.push({ x: gx, y: gy });
      lines.push(curvePath(samples));
    }
    // horizontal lines
    const yStep = 34;
    for (let gy = 28; gy <= VH - 28; gy += yStep) {
      const samples: { x: number; y: number }[] = [];
      for (let gx = 28; gx <= VW - 28; gx += 16) samples.push({ x: gx, y: gy });
      lines.push(curvePath(samples));
    }
    return lines;
  }, []);

  /* ── Quantum probability cloud (right half) ── */
  const quanta = useMemo<Quantum[]>(() => {
    // deterministic pseudo-random so it renders identically server/client
    let seed = 1337;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    const arr: Quantum[] = [];
    const N = 42;
    for (let i = 0; i < N; i++) {
      // bias into the right half, fading toward center
      const cx = CX + 30 + rnd() * (VW - CX - 56);
      const cy = 30 + rnd() * (VH - 60);
      const ring = rnd() > 0.62;
      arr.push({
        cx,
        cy,
        r: ring ? 4 + rnd() * 9 : 1.4 + rnd() * 2.8,
        delay: rnd() * 2.4,
        dur: 2 + rnd() * 2.6,
        ring,
      });
    }
    return arr;
  }, []);

  /* light rAF jitter for the quantum dots — subtle superposition shimmer */
  useEffect(() => {
    let mounted = true;
    let last = 0;
    const loop = (now: number) => {
      if (!mounted) return;
      // throttle to ~20fps; cheap and clean
      if (now - last > 50) {
        setT(now / 1000);
        last = now;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      mounted = false;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="w-full">
      {/* ── PART 1 · the centerpiece canvas ── */}
      <figure className="relative w-full overflow-hidden rounded-2xl border border-gold-500/10 bg-void-900/40 panel">
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          width="100%"
          role="img"
          aria-label={
            lang === "zh"
              ? "平滑时空与量子概率云汇聚于量子引力核心"
              : "Smooth spacetime and a quantum probability cloud converging at a quantum-gravity core"
          }
          className="block h-auto w-full"
          style={{ aspectRatio: `${VW} / ${VH}` }}
        >
          <defs>
            <radialGradient id="sq-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe09a" stopOpacity="1" />
              <stop offset="40%" stopColor="#f5cb5c" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#e8b53d" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sq-well" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#070710" stopOpacity="0.92" />
              <stop offset="70%" stopColor="#0c0c18" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0c0c18" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sq-flux" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#33cfe8" stopOpacity="0.16" />
              <stop offset="60%" stopColor="#7fe6f5" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#7fe6f5" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="sq-plasm" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff5d9e" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ff93c2" stopOpacity="0.2" />
            </linearGradient>
            <filter id="sq-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* faint pole tints */}
          <rect x="0" y="0" width={CX} height={VH} fill="#33cfe8" opacity="0.018" />
          <rect x={CX} y="0" width={CX} height={VH} fill="#ff5d9e" opacity="0.02" />

          {/* LEFT — warped smooth spacetime grid */}
          <g stroke="url(#sq-flux)" fill="none" strokeWidth="0.7" opacity="0.85">
            {grid.map((d, i) => (
              <path key={`g${i}`} d={d} strokeLinecap="round" />
            ))}
          </g>

          {/* gravity-well shadow at center */}
          <circle cx={CX} cy={CY + 16} r={120} fill="url(#sq-well)" />

          {/* RIGHT — quantum probability cloud */}
          <g>
            {quanta.map((q, i) => {
              // subtle rAF jitter — tiny positional shimmer (superposition)
              const jx = Math.sin(t * 1.3 + i) * 1.1;
              const jy = Math.cos(t * 1.1 + i * 0.7) * 1.1;
              const cx = q.cx + jx;
              const cy = q.cy + jy;
              if (q.ring) {
                return (
                  <circle
                    key={`q${i}`}
                    cx={cx}
                    cy={cy}
                    r={q.r}
                    fill="none"
                    stroke="url(#sq-plasm)"
                    strokeWidth="0.9"
                    className="pulse"
                    style={{ animationDelay: `${q.delay}s`, animationDuration: `${q.dur}s` }}
                  />
                );
              }
              return (
                <circle
                  key={`q${i}`}
                  cx={cx}
                  cy={cy}
                  r={q.r}
                  fill="#ff93c2"
                  className="pulse"
                  style={{ animationDelay: `${q.delay}s`, animationDuration: `${q.dur}s` }}
                />
              );
            })}
          </g>

          {/* converging field lines drawn from both poles into the core */}
          <g fill="none" strokeWidth="0.8" opacity="0.5">
            <path
              d={`M 70 ${CY - 70} Q ${CX - 120} ${CY} ${CX - 20} ${CY}`}
              stroke="#33cfe8"
              opacity="0.4"
            />
            <path
              d={`M 70 ${CY + 78} Q ${CX - 120} ${CY + 20} ${CX - 20} ${CY + 6}`}
              stroke="#33cfe8"
              opacity="0.3"
            />
            <path
              d={`M ${VW - 70} ${CY - 74} Q ${CX + 120} ${CY} ${CX + 20} ${CY}`}
              stroke="#ff5d9e"
              opacity="0.4"
            />
            <path
              d={`M ${VW - 70} ${CY + 80} Q ${CX + 120} ${CY + 20} ${CX + 20} ${CY + 6}`}
              stroke="#ff5d9e"
              opacity="0.3"
            />
          </g>

          {/* CENTER — breathing gold core */}
          <g className="breathe" style={{ transformOrigin: `${CX}px ${CY}px` }}>
            <circle cx={CX} cy={CY} r={46} fill="url(#sq-core)" />
            <circle
              cx={CX}
              cy={CY}
              r={15}
              fill="#ffe09a"
              filter="url(#sq-glow)"
            />
            <circle cx={CX} cy={CY} r={26} fill="none" stroke="#f5cb5c" strokeWidth="0.8" opacity="0.6" />
          </g>

          {/* core label */}
          <text
            x={CX}
            y={CY + 64}
            textAnchor="middle"
            className="display"
            fill="#ffe09a"
            fontSize="13"
            style={{ letterSpacing: "0.02em" }}
          >
            {lang === "zh" ? "量子引力" : "Quantum gravity"}
          </text>

          {/* pole labels */}
          <text
            x="20"
            y="26"
            className="display"
            fill="#7fe6f5"
            fontSize="11.5"
          >
            {lang === "zh" ? "相对论 · 平滑、决定论的时空" : "Relativity · smooth, deterministic spacetime"}
          </text>
          <text
            x={VW - 20}
            y="26"
            textAnchor="end"
            className="display"
            fill="#ff93c2"
            fontSize="11.5"
          >
            {lang === "zh" ? "量子 · 离散、概率性" : "Quantum · discrete, probabilistic"}
          </text>
        </svg>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[0.62rem]">
          <span className="label-mono flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#33cfe8" }} />
            <T v={{ en: "Spacetime", zh: "时空" }} />
          </span>
          <span className="label-mono flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#ff5d9e" }} />
            <T v={{ en: "Probability", zh: "概率" }} />
          </span>
          <span className="label-mono flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#f5cb5c" }} />
            <T v={{ en: "Synthesis", zh: "综合" }} />
          </span>
        </figcaption>
      </figure>

      {/* ── caption tying it together ── */}
      <p className="mx-auto mt-5 max-w-2xl text-center text-[0.93rem] leading-relaxed text-ink-300">
        <T
          v={{
            en: "The conflict is the clue. Two flawless theories break exactly where they meet — and the most promising fix says spacetime is not fundamental at all, but woven from quantum entanglement.",
            zh: "冲突本身就是线索。两个完美无瑕的理论，恰恰在相遇处崩溃——而最有希望的修复指出：时空根本不是基本的，而是由量子纠缠编织而成。",
          }}
        />
      </p>

      {/* ── PART 2 · roads to unified physics ── */}
      <div className="mt-12">
        <p className="label-mono mb-4 text-center">
          {lang === "zh" ? "通往统一物理之路" : "ROADS TO UNIFIED PHYSICS"}
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UNIFICATION.map((u, i) => (
            <article key={i} className="panel rounded-xl p-4">
              <h3 className="display mb-1.5 text-[0.98rem] gold-text">
                <T v={u.name} />
              </h3>
              <p className="text-[0.86rem] leading-relaxed text-ink-300">
                <T v={u.idea} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
