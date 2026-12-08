"use client";

import { useEffect, useRef } from "react";

type Ember = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number };

/** Sparks lifting off the oven. They scatter from the mouse and sleep when off screen. */
export default function Embers({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0, h = 0, raf = 0, last = 0;
    const mouse = { x: -999, y: -999 };
    const spawn = (e: Partial<Ember> = {}): Ember => {
      const max = 4 + Math.random() * 6;
      return Object.assign(e, {
        x: Math.random() * w, y: h * (0.35 + Math.random() * 0.7),
        vx: (Math.random() - 0.5) * 16, vy: -(18 + Math.random() * 46),
        r: 0.6 + Math.random() * 1.7, life: 0, max,
      });
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const embers = Array.from({ length: w < 700 ? 34 : 75 }, () => {
      const e = spawn();
      e.life = Math.random() * e.max;
      return e;
    });

    const frame = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const e of embers) {
        e.life += dt;
        if (e.life > e.max || e.y < -10) spawn(e);
        const dx = e.x - mouse.x, dy = e.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140 && d > 0) {
          e.vx += (dx / d) * (140 - d) * 2.4 * dt;
          e.vy += (dy / d) * (140 - d) * 1.4 * dt;
        }
        e.vx += Math.sin(t / 900 + e.max * 9) * 14 * dt - e.vx * 0.5 * dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        const a = Math.sin((e.life / e.max) * Math.PI);
        ctx.fillStyle = `rgba(232,104,44,${a * 0.16})`;
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 4, 0, 7); ctx.fill();
        ctx.fillStyle = `rgba(255,205,110,${a * 0.95})`;
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 7); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      mouse.x = e.clientX - b.left;
      mouse.y = e.clientY - b.top;
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame((t) => { last = t; frame(t); });
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
