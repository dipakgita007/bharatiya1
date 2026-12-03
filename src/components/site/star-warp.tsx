import { useEffect, useRef } from "react";

// Star Warp background for the course section. One canvas, section-only.
const COLORS = ["#07502e", "#ecb322", "#1f1bde"];
type Star = { x: number; y: number; z: number; pz: number; c: string };

export function StarWarp() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    const host = el?.parentElement;
    if (!el || !cv || !host) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = mobile ? 90 : 220;
    let w = 1, h = 1, raf = 0, run = !document.hidden, vis = true;
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const stars: Star[] = [];
    const spawn = (s?: Star): Star => {
      const z = s ? 1 : Math.random();
      const n = s ?? ({} as Star);
      n.x = (Math.random() - 0.5) * 2;
      n.y = (Math.random() - 0.5) * 2;
      n.z = z;
      n.pz = z;
      n.c = COLORS[Math.floor(Math.random() * COLORS.length)]!;
      return n;
    };
    for (let i = 0; i < count; i++) stars.push(spawn());

    const size = () => {
      const r = el.getBoundingClientRect();
      const d = Math.min(mobile ? 1.5 : 2, window.devicePixelRatio || 1);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      cv.width = w * d;
      cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (speed: number) => {
      ctx.clearRect(0, 0, w, h);
      m.x += (m.tx - m.x) * 0.05;
      m.y += (m.ty - m.y) * 0.05;
      const cx = w * m.x, cy = h * m.y, sc = Math.max(w, h) * 0.5;
      ctx.lineCap = "round";
      for (const s of stars) {
        s.pz = s.z;
        s.z -= speed;
        if (s.z <= 0.02) { spawn(s); continue; }
        const x = cx + (s.x / s.z) * sc, y = cy + (s.y / s.z) * sc;
        const px = cx + (s.x / s.pz) * sc, py = cy + (s.y / s.pz) * sc;
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) { spawn(s); continue; }
        ctx.globalAlpha = Math.min(0.55, (1 - s.z) * 0.6);
        ctx.strokeStyle = s.c;
        ctx.lineWidth = (1 - s.z) * 2.2 + 0.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    const loop = () => {
      raf = 0;
      if (!run || !vis) return;
      draw(0.006);
      raf = requestAnimationFrame(loop);
    };
    const go = () => { if (!raf && run && vis) raf = requestAnimationFrame(loop); };
    const still = () => { for (const s of stars) s.pz = s.z + 0.03; draw(0); };

    size();
    const onResize = () => { size(); if (reduced) still(); };
    window.addEventListener("resize", onResize);
    if (reduced) {
      still();
      return () => window.removeEventListener("resize", onResize);
    }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      m.tx = 0.35 + ((e.clientX - r.left) / r.width) * 0.3;
      m.ty = 0.35 + ((e.clientY - r.top) / r.height) * 0.3;
    };
    const onLeave = () => { m.tx = 0.5; m.ty = 0.5; };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver((e) => { vis = !!e[0]?.isIntersecting; go(); });
    io.observe(el);
    const onVis = () => { run = !document.hidden; go(); };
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
    <div ref={wrap} className="star-warp" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
