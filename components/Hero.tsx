"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { photos } from "@/lib/content";
import Embers from "./Embers";
import { ease, Lines, Magnetic, OrderButton } from "./ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex h-svh min-h-[38rem] items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: photoY }}>
        <motion.div className="absolute inset-0" initial={{ scale: 1.18 }} animate={{ scale: 1.02 }} transition={{ duration: 2.6, delay: 1.1, ease }}>
          <Image src={photos.hero} alt="A wood-fired pizza resting in front of a burning oven" fill priority sizes="100vw" className="object-cover object-[62%_40%]" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-coal)_4%,#121110d9_32%,#12111033_68%,#121110a6)]" />
      <Embers className="absolute inset-0 size-full" />

      <motion.div style={{ y: textY, opacity: fade }} className="shell relative pb-24 sm:pb-14">
        <Lines as="h1" onLoad delay={0.75} lines={["Lifestyle,", "redefined."]} className="text-[min(18vw,15vh)] sm:text-[clamp(3.6rem,min(13.5vw,23vh),13rem)] !leading-[1]" />
        <motion.div className="mt-7 flex flex-col gap-7 md:flex-row md:items-end md:justify-between" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.9, ease }}>
          <p className="max-w-[34ch] text-lg leading-relaxed text-bone/90 md:text-xl">Asian, Nigerian and wood-fired Napoli cooking, all under one roof in Asaba.</p>
          <div className="flex flex-wrap gap-3">
            <Magnetic><OrderButton /></Magnetic>
            <Magnetic><a href="#book" className="btn-line">Book a table</a></Magnetic>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
