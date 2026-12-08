"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { photos } from "@/lib/content";
import { Lines, Magnetic, OrderButton, Rise } from "./ui";

/** A whole pizza that turns as you scroll, the way it gets turned in the oven. */
export default function Pizza() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [-70, 110]), { stiffness: 60, damping: 20 });

  return (
    <section ref={ref} id="pizza" className="relative overflow-hidden bg-[#0c0b0a]">
      <div className="shell relative grid items-center lg:min-h-[54rem] lg:grid-cols-2">
        <div className="relative z-10 pt-24 pb-10 lg:py-36">
          <Lines lines={["Napoli,", "by way", "of Asaba"]} className="text-[clamp(3rem,7.4vw,7.2rem)]" />
          <Rise delay={0.15}>
            <p className="mt-8 max-w-[36ch] text-lg leading-relaxed text-ash">Real wood, real flame, and a crust that blisters in about ninety seconds. Every pizza is turned by hand until the edge is just right.</p>
            <Magnetic className="mt-9"><OrderButton>Order a pizza</OrderButton></Magnetic>
          </Rise>
        </div>
        <div className="relative aspect-square w-[118vw] max-lg:-mb-[34vw] max-lg:ml-[calc(50%-59vw)] lg:absolute lg:top-1/2 lg:-right-[12%] lg:w-[62%] lg:-translate-y-1/2">
          <div className="glow absolute -inset-[12%] rounded-full bg-[radial-gradient(circle,#e8682c99_35%,#d4a01733_56%,transparent_70%)]" />
          <motion.div style={{ rotate }} className="absolute inset-0 overflow-hidden rounded-full">
            <Image src={photos.pizza} alt="Pepperoni pizza seen from above" fill sizes="(min-width: 1024px) 60vw, 118vw" className="translate-x-[2%] scale-[1.17] object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
