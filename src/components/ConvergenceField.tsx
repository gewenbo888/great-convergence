"use client";

import { useEffect, useRef } from "react";

/* Hero canvas: two particle streams — cyan (pole A) drifting in from the left,
   rose (pole B) from the right — spiral into a glowing gold core at the centre,
   brightening toward gold as they converge. Cosmic, alive, performant. */

type P = {
  pole: 0 | 1; // 0 = cyan/left, 1 = rose/right
  ang: number; // orbital angle
  rad: number; // distance from core
  spd: number; // angular speed
  in: number; // inward speed
  size: number;
  seed: number;
};

export default function ConvergenceField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0,
      h = 0,
      cx = 0,
      cy = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const COUNT = window.innerWidth < 768 ? 90 : 170;
    const parts: P[] = [];

    function spawn(p?: P): P {
      const pole: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
      const part: P = p ?? ({} as P);
      part.pole = pole;
      part.ang = (pole === 0 ? Math.PI : 0) + (Math.random() - 0.5) * 1.6;
      part.rad = Math.max(w, h) * (0.42 + Math.random() * 0.32);
      part.spd = (0.0008 + Math.random() * 0.0016) * (pole === 0 ? 1 : -1);
      part.in = 0.12 + Math.random() * 0.4;
      part.size = 0.6 + Math.random() * 1.7;
      part.seed = Math.random() * 1000;
      return part;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      cx = w * 0.5;
      cy = h * 0.52;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    for (let i = 0; i < COUNT; i++) parts.push(spawn());

    const CYAN = [51, 207, 232];
    const ROSE = [255, 93, 158];
    const GOLD = [245, 203, 92];

    function mix(a: number[], b: number[], t: number) {
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }

    let t = 0;
    function frame() {
      t += 1;
      ctx!.clearRect(0, 0, w, h);

      // faint converging field lines
      ctx!.globalCompositeOperation = "lighter";

      const coreR = Math.max(w, h) * 0.05;

      for (const p of parts) {
        p.ang += p.spd * (1 + (coreR * 2) / Math.max(p.rad, 30));
        p.rad -= p.in;
        if (p.rad < coreR * 0.7) spawn(p);

        const x = cx + Math.cos(p.ang) * p.rad;
        const y = cy + Math.sin(p.ang) * p.rad * 0.62;

        // converge factor: 1 at core, 0 far out
        const conv = Math.max(0, 1 - p.rad / (Math.max(w, h) * 0.55));
        const base = p.pole === 0 ? CYAN : ROSE;
        const col = mix(base, GOLD, conv * conv);
        const alpha = 0.18 + conv * 0.62;
        const size = p.size * (0.7 + conv * 1.5);

        // glow dot
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${alpha})`;
        ctx!.arc(x, y, size, 0, Math.PI * 2);
        ctx!.fill();

        // trailing line toward core for converging particles
        if (conv > 0.25) {
          const tx = cx + Math.cos(p.ang) * (p.rad - 14);
          const ty = cy + Math.sin(p.ang) * (p.rad - 14) * 0.62;
          ctx!.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${alpha * 0.5})`;
          ctx!.lineWidth = size * 0.5;
          ctx!.beginPath();
          ctx!.moveTo(x, y);
          ctx!.lineTo(tx, ty);
          ctx!.stroke();
        }
      }

      // the gold core
      const pulse = 1 + Math.sin(t * 0.03) * 0.12;
      const g = ctx!.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.4 * pulse);
      g.addColorStop(0, "rgba(255,224,154,0.95)");
      g.addColorStop(0.25, "rgba(245,203,92,0.55)");
      g.addColorStop(0.6, "rgba(199,147,37,0.16)");
      g.addColorStop(1, "rgba(199,147,37,0)");
      ctx!.fillStyle = g;
      ctx!.beginPath();
      ctx!.arc(cx, cy, coreR * 3.4 * pulse, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.globalCompositeOperation = "source-over";

      if (!reduce) raf = requestAnimationFrame(frame);
    }

    frame();
    if (reduce) {
      // render a couple of frames then stop
      for (let i = 0; i < 60; i++) frame();
    }

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="h-full w-full" aria-hidden />;
}
