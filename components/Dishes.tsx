"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { dishes, naira } from "@/lib/content";
import { useHouse } from "./Providers";
import { ease, Lines } from "./ui";

export default function Dishes() {
  const rail = useRef<HTMLUListElement>(null);
  const { cart, setQty } = useHouse();
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = () => {
    const el = rail.current;
    if (!el) return;
    const start = el.scrollLeft < 8, end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  };
  useEffect(() => {
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);
  const move = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <section id="menu" className="overflow-hidden py-24 md:py-36">
      <div className="shell mb-8 flex items-end justify-between gap-6 md:mb-10">
        <Lines lines={["Dishes people", "come back for"]} className="h-section" />
        <div className="hidden shrink-0 gap-2 pb-2 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} type="button" aria-label={d < 0 ? "Previous dishes" : "More dishes"} disabled={d < 0 ? edge.start : edge.end} onClick={() => move(d)} className="grid size-14 place-items-center rounded-full border border-bone/30 transition-colors hover:border-gold hover:text-flare disabled:pointer-events-none disabled:opacity-30">
              <svg viewBox="0 0 24 24" className={`size-5 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
            </button>
          ))}
        </div>
      </div>
      <ul ref={rail} onScroll={measure} className="rail no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto py-6 md:gap-5">
        {dishes.map((d, i) => {
          const qty = cart[d.id] ?? 0;
          return (
            <motion.li key={d.id} className="w-[min(78vw,21.5rem)] shrink-0 snap-start" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9, delay: Math.min(i, 4) * 0.07, ease }}>
              <article className="group relative aspect-[3/4.1] overflow-hidden rounded-2xl ring-1 ring-bone/10 transition-[translate,box-shadow] duration-700 ease-house hover:-translate-y-2 hover:shadow-[0_24px_60px_-18px_#d4a01773] hover:ring-gold/50">
                <Image src={d.photo} alt={d.name} fill sizes="(min-width: 640px) 36rem, 130vw" className="object-cover transition-transform duration-[1100ms] ease-house group-hover:scale-[1.07]" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,#0e0d0cfa_6%,#0e0d0cb8_34%,transparent_66%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-[1.75rem]">{d.name}</h3>
                  <div className="dish-note"><p className="overflow-hidden leading-relaxed text-bone/85"><span className="block pt-2">{d.text}</span></p></div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-semibold tabular-nums">{naira(d.price)}</span>
                    <motion.button type="button" whileTap={{ scale: 0.86 }} onClick={() => setQty(d.id, qty + 1)} aria-label={`Add ${d.name} to order${qty ? `, ${qty} added` : ""}`} className={`grid size-12 place-items-center overflow-hidden rounded-full font-semibold text-coal transition-colors hover:bg-flare ${qty ? "bg-gold" : "bg-bone"}`}>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span key={qty} className="text-lg tabular-nums" initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -22, opacity: 0 }}>
                          {qty || <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M12 4v16M4 12h16" /></svg>}
                        </motion.span>
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </div>
              </article>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
