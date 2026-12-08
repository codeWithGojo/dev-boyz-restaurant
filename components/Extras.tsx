"use client";

import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useHouse } from "./Providers";

/** Gold ring that trails the real cursor and opens up over anything clickable. */
export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 34 }), sy = useSpring(y, { stiffness: 420, damping: 34 });
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setOn(true);
      setHot(e.target instanceof Element && !!e.target.closest("a, button, [type=range]"));
    };
    const leave = () => setOn(false);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);
  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[90] -mt-4 -ml-4 size-8 rounded-full border border-flare" style={{ x: sx, y: sy }} initial={{ opacity: 0 }} animate={{ opacity: on ? (hot ? 1 : 0.55) : 0, scale: hot ? 1.7 : 1 }} transition={{ duration: 0.25 }} />
  );
}

/** On phones: always there after the hero. On desktop: only once the order has something in it. */
export function FloatingOrder() {
  const { count, setOrderOpen } = useHouse();
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setPast(v > innerHeight * 0.6));
  return (
    <AnimatePresence>
      {(past || count > 0) && (
        <motion.div className={`fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:inset-x-auto sm:right-6 ${count ? "" : "sm:hidden"}`} initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
          <button type="button" onClick={() => setOrderOpen(true)} className="btn-gold w-full shadow-[0_10px_40px_-6px_#000]"><span className="relative">{count ? `View order (${count})` : "Order now"}</span></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
