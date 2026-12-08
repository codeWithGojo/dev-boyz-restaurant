"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useHouse } from "./Providers";

export const ease = [0.2, 0.8, 0.2, 1] as const;

/** Headline whose lines rise out of a mask, one after another. */
export function Lines({ lines, className, delay = 0, as = "h2", onLoad = false }: { lines: string[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3"; onLoad?: boolean }) {
  const Tag = motion[as];
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <Tag className={className} initial="hide" {...trigger} transition={{ staggerChildren: 0.11, delayChildren: delay }}>
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.2em]">
          <motion.span
            className="block origin-left"
            variants={{ hide: { y: "115%", rotate: 3 }, show: { y: 0, rotate: 0 } }}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.11 }}
          >
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease, delay }}>
      {children}
    </motion.div>
  );
}

/** Pulls its child gently towards the mouse. */
export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const still = useReducedMotion();
  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.22);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function OrderButton({ className = "", children = "Order online" }: { className?: string; children?: React.ReactNode }) {
  const { setOrderOpen } = useHouse();
  return (
    <button type="button" className={`btn-gold ${className}`} onClick={() => setOrderOpen(true)}>
      <span className="relative">{children}</span>
    </button>
  );
}

/** Counts up once when seen. The final value reserves the width, so text never shifts. */
export function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const still = useReducedMotion();
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [seen, still, to]);
  return (
    <span ref={ref} className="inline-grid text-right text-gold">
      <span className="invisible col-start-1 row-start-1" aria-hidden>{prefix}{to}{suffix}</span>
      <span className="col-start-1 row-start-1" aria-hidden>{prefix}{n}{suffix}</span>
      <span className="sr-only">{prefix}{to}{suffix}</span>
    </span>
  );
}
