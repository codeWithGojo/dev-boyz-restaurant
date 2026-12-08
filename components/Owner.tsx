"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { owner } from "@/lib/content";
import { Lines, Rise } from "./ui";

export default function Owner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["9%", "-9%"]);

  return (
    <section ref={ref} id="owner" className="shell grid gap-12 py-24 md:py-40 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-24">
      <Rise className="relative aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_110%,#e8682c_0%,#8a4312_28%,#2a1c12_62%,#1a1714_100%)]">
        {owner.photo ? (
          <Image src={owner.photo} alt={owner.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        ) : (
          <motion.span style={{ y: drift }} aria-hidden className="absolute inset-0 grid place-items-center font-display text-[clamp(12rem,27vw,23rem)] leading-none tracking-[0.03em] text-gold">{owner.initials}</motion.span>
        )}
      </Rise>
      <div>
        <Rise><h2 className="text-3xl text-gold md:text-4xl">Meet the owner</h2></Rise>
        <Lines as="h3" lines={owner.name.split(" ")} className="mt-5 text-[clamp(3.6rem,8.4vw,8.4rem)] !leading-[0.95]" />
        <Rise delay={0.15}>
          <div className="mt-8 max-w-[50ch] space-y-5 text-lg leading-relaxed text-bone/85">
            {owner.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-10 max-w-[36rem] border-t border-line">
            {owner.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="text-ash">{k}</dt><dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Rise>
      </div>
    </section>
  );
}
