"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";
import { loyaltyTerms, site } from "@/lib/content";
import { Lines, Rise } from "./ui";

export default function Loyalty() {
  const card = useRef<HTMLDivElement>(null);
  const seen = useInView(card, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 });

  return (
    <section id="loyalty" className="bg-gold text-coal">
      <div className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <Lines lines={["35 points.", "One free buffet."]} className="text-[clamp(2.6rem,5.8vw,5.6rem)]" />
          <Rise delay={0.1}>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed font-medium">You keep coming back. It&rsquo;s only fair that Sunday is on us once in a while.</p>
            <ul className="mt-8 max-w-[52ch] border-t border-coal/35">
              {loyaltyTerms.map((t) => <li key={t} className="border-b border-coal/35 py-3.5 leading-snug">{t}</li>)}
            </ul>
          </Rise>
        </div>
        <div
          ref={card}
          className="[perspective:1100px]"
          onPointerMove={(e) => {
            if (still || e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 22);
            rx.set(((e.clientY - r.top) / r.height - 0.5) * -18);
          }}
          onPointerLeave={() => { rx.set(0); ry.set(0); }}
        >
          <motion.div style={{ rotateX: rx, rotateY: ry }} className="mx-auto flex aspect-[1.586] w-full max-w-[36rem] flex-col justify-between rounded-[1.4rem] bg-[linear-gradient(130deg,#2a2622,#121110_55%,#211d18)] p-6 text-bone shadow-[0_40px_70px_-30px_#3a2a00] sm:p-9">
            <div className="flex items-start justify-between">
              <span className="font-display text-2xl sm:text-4xl">{site.name}</span>
              <span className="text-sm text-ash sm:text-base">{site.city}</span>
            </div>
            <div>
              <p className="mb-4 text-lg sm:text-xl">This one&rsquo;s on the house.</p>
              <div className="flex h-9 gap-[3px] sm:h-14 sm:gap-1.5" role="img" aria-label="35 of 35 points collected">
                {Array.from({ length: 35 }, (_, i) => (
                  <span key={i} className={`flex-1 origin-bottom rounded-full transition-[background-color,scale] duration-500 ease-house ${seen ? "bg-gold" : "scale-y-40 bg-line"}`} style={{ transitionDelay: `${i * 38}ms` }} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
