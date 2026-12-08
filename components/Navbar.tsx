"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { useHouse } from "./Providers";
import { ease, Magnetic, OrderButton } from "./ui";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const { lockScroll } = useHouse();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 60));

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      lockScroll(false);
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open, lockScroll]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`relative z-10 transition-colors duration-500 ${solid && !open ? "bg-coal/80 backdrop-blur-xl" : ""}`}>
        <div className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ${solid ? "h-[4.5rem]" : "h-[5.5rem]"}`}>
          <a href="#top" onClick={() => setOpen(false)} className="font-display text-[1.7rem] leading-none whitespace-nowrap">
            {site.name}
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="group relative py-2 text-[0.95rem] whitespace-nowrap">
                {l.label}
                <span className="absolute inset-x-0 bottom-1 h-px origin-right scale-x-0 bg-gold transition-transform duration-500 ease-house group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Magnetic className="max-sm:hidden"><OrderButton className="!min-h-11 !px-5" /></Magnetic>
            <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="relative -mr-3 size-12 lg:hidden">
              <span className={`absolute left-3 h-0.5 w-6 bg-bone transition-all duration-300 ${open ? "top-[1.45rem] rotate-45" : "top-[1.2rem]"}`} />
              <span className={`absolute left-3 h-0.5 w-6 bg-bone transition-all duration-300 ${open ? "top-[1.45rem] -rotate-45" : "top-[1.7rem]"}`} />
            </button>
          </div>
        </div>
        <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold" aria-hidden />
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu" aria-label="Mobile" data-lenis-prevent
            className="fixed inset-0 flex flex-col justify-center gap-1 overflow-y-auto bg-coal px-5 pt-20 pb-24 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
          >
            {[...nav, { href: "#book", label: "Book a table" }].map((l, i) => (
              <motion.a key={l.href} href={l.href} onClick={() => { lockScroll(false); setOpen(false); }} className="py-2 font-display text-[2.5rem] leading-tight" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.6, ease }}>
                {l.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
