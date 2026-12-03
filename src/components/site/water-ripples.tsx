import { useEffect, useRef } from "react";

// Water Ripples background, adapted from the supplied snippet. One canvas, hero-only.
const COLORS = { a: "#24BCE0", b: "#0B7A75", c: "#B9EAF5", bg: "#EAF5FC" };

type Ripple = { x: number; y: number; b: number };

function rgb(h: string, a = 1) {
  h = h.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
const R = (a: number, b: number) => a + Math.random() * (b - a);

export function WaterRipples() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    const host = el?.parentElement;
    if (!el || !cv || !host) return;
    const x = cv.getContext("2d");
    if (!x) return;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const S = { w: 0, h: 0, m: { x: 0.5, y: 0.5, on: false }, r: [] as Ripple[], lt: 0 };
    let run = !document.hidden;
    let vis = true;
    let raf = 0;
    const t0 = performance.now();
    const maxAlpha = 0.32; // subtle

    const init = () => {
      S.r = [];
      S.lt = 0;
      for (let i = 0; i < (mobile ? 2 : 4); i++)
        S.r.push({ x: R(0.15, 0.85) * S.w, y: R(0.2, 0.8) * S.h, b: -i * 0.9 });
    };
    const size = () => {
      const r = el.getBoundingClientRect();
      const d = Math.min(mobile ? 1 : 2, window.devicePixelRatio || 1);
      S.w = Math.max(1, r.width);
      S.h = Math.max(1, r.height);
      cv.width = S.w * d;
      cv.height = S.h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
      init();
    };
    const draw = (t: number) => {
      x.clearRect(0, 0, S.w, S.h);
      if (t - S.lt > (mobile ? 1.6 : 0.9)) {
        S.lt = t;
        S.r.push({ x: R(0, S.w), y: R(0, S.h), b: t });
      }
      if (S.m.on && Math.random() < 0.15) S.r.push({ x: S.m.x * S.w, y: S.m.y * S.h, b: t });
      const rings = mobile ? 2 : 3;
      for (let i = S.r.length - 1; i >= 0; i--) {
        const q = S.r[i]!;
        const a = t - q.b;
        if (a > 4) {
          S.r.splice(i, 1);
          continue;
        }
        for (let k = 0; k < rings; k++) {
          const rr = a * 60 - k * 14;
          if (rr <= 0) continue;
          const col = k === 0 ? COLORS.b : k === 1 ? COLORS.a : COLORS.c;
          x.strokeStyle = rgb(col, Math.max(0, maxAlpha - a * 0.08) * (1 - k * 0.25));
          x.lineWidth = 1.5;
          x.beginPath();
          x.ellipse(q.x, q.y, rr, rr * 0.55, 0, 0, 6.283);
          x.stroke();
        }
      }
    };
    const loop = (n: number) => {
      raf = 0;
      if (!run || !vis) return;
      draw((n - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };
    const go = () => {
      if (!raf && run && vis) raf = requestAnimationFrame(loop);
    };

    size();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onResize = () => {
      size();
      if (reduced) draw(2);
    };
    window.addEventListener("resize", onResize);
    if (reduced) {
      draw(2);
      return () => window.removeEventListener("resize", onResize);
    }
    // Layer has pointer-events:none, so track the pointer on the hero itself.
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      S.m.x = (e.clientX - r.left) / r.width;
      S.m.y = (e.clientY - r.top) / r.height;
      S.m.on = true;
    };
    const onLeave = () => {
      S.m.on = false;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver((e) => {
      vis = !!e[0]?.isIntersecting;
      go();
    });
    io.observe(el);
    const onVis = () => {
      run = !document.hidden;
      go();
    };
    document.addEventListener("visibilitychange", onVis);
    go();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="hero-ripples" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
