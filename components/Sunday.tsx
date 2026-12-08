"use client";

import Image from "next/image";
import { motion, useAnimationControls } from "motion/react";
import { photos } from "@/lib/content";
import { useHouse } from "./Providers";
import { ease, Lines, Rise } from "./ui";

function Castle() {
  const bounce = useAnimationControls();
  const jump = () => bounce.start({ scaleY: [1, 0.72, 1.16, 0.93, 1.03, 1], scaleX: [1, 1.13, 0.92, 1.04, 0.99, 1], y: [0, 0, -26, 0, -5, 0], transition: { duration: 0.95, ease: "easeOut" } });
  return (
    <button type="button" onClick={jump} onPointerEnter={(e) => e.pointerType === "mouse" && jump()} aria-label="Bounce the castle" className="block w-36 shrink-0 rounded-xl sm:w-48">
      <motion.svg viewBox="0 0 200 170" animate={bounce} style={{ originY: 1, originX: 0.5 }} className="w-full overflow-visible" aria-hidden>
        <path d="M34 36 52 6l18 30Zm96 0 18-30 18 30Z" fill="#e8682c" />
        <rect x="32" y="32" width="40" height="112" rx="14" fill="#d4a017" />
        <rect x="128" y="32" width="40" height="112" rx="14" fill="#d4a017" />
        <path d="M66 144V80a11 11 0 0 1 22 0 12 12 0 0 1 24 0 11 11 0 0 1 22 0v64Z" fill="#f0c34e" />
        <path d="M80 144v-24a20 20 0 0 1 40 0v24Z" fill="#1c1a18" />
        <rect x="12" y="136" width="176" height="30" rx="15" fill="#e8682c" />
        <circle cx="52" cy="66" r="7" fill="#1c1a18" /><circle cx="148" cy="66" r="7" fill="#1c1a18" />
      </motion.svg>
    </button>
  );
}

export default function Sunday() {
  const { setOccasion, setGuests } = useHouse();
  return (
    <section id="sunday" className="overflow-hidden bg-soot">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="relative min-h-[24rem] overflow-hidden lg:min-h-[50rem]">
          <motion.div className="absolute inset-0" initial={{ scale: 1.25 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.8, ease }}>
            <Image src={photos.buffet} alt="Buffet table lined with warm serving dishes" fill sizes="(min-width: 1024px) 80vw, 150vw" className="object-cover brightness-[0.82]" />
          </motion.div>
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4.5vw,4.5rem)] py-20 lg:py-28">
          <Lines lines={["Sunday is", "for seconds"]} className="text-[clamp(2.6rem,5.4vw,5.4rem)]" />
          <Rise delay={0.1}>
            <p className="mt-7 max-w-[42ch] text-lg leading-relaxed text-ash">More than 60 dishes from all three kitchens, one long table, and nowhere else to be. Thirds are also fine.</p>
            <div className="mt-10 flex items-center gap-6">
              <Castle />
              <p className="max-w-[20ch] text-lg leading-snug">There&rsquo;s a bouncing castle for the kids. Go on, try it.</p>
            </div>
            <a href="#book" className="btn-line mt-10" onClick={() => { setOccasion("Sunday buffet"); setGuests(4); }}>Save seats for Sunday</a>
          </Rise>
        </div>
      </div>
    </section>
  );
}
