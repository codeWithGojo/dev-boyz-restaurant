"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { memo, useRef, useState } from "react";
import { photos } from "@/lib/content";
import { useHouse } from "./Providers";
import { Lines, Rise } from "./ui";

const SEATS = Array.from({ length: 10 }, (_, s) => {
  const a = (s / 10) * Math.PI * 2 - Math.PI / 2;
  return [(Math.cos(a) * 34).toFixed(1), (Math.sin(a) * 34).toFixed(1)] as const;
});

const Table = memo(function Table({ i, taken }: { i: number; taken: number }) {
  return (
    <g transform={`translate(${50 + (i % 7) * 100} ${50 + Math.floor(i / 7) * 100})`}>
      <circle r="20" className="transition-[fill] duration-500" fill={taken ? "#d4a01759" : "#26231f"} />
      {SEATS.map(([x, y], s) => <circle key={s} cx={x} cy={y} r="6" className="transition-[fill] duration-300" fill={s < taken ? "#d4a017" : "#453f37"} />)}
    </g>
  );
});

/** 35 tables of 10: every one of the hall's 350 seats, filled by the slider. */
export default function Events() {
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photo, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const [party, setParty] = useState(120);
  const { setGuests, setOccasion } = useHouse();
  const tables = Math.ceil(party / 10);

  return (
    <section id="events">
      <div ref={photo} className="relative h-[70vh] min-h-[28rem] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[14%]">
          <Image src={photos.hall} alt="Event hall set with round tables under chandeliers" fill sizes="(max-width: 640px) 200vw, 100vw" className="object-cover brightness-[0.62] saturate-[0.8]" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-coal)_2%,transparent_60%)]" />
        <div className="shell absolute inset-x-0 bottom-0">
          <Lines lines={["Hosting since", "12.12.12"]} className="text-[clamp(3rem,9.5vw,9rem)]" />
        </div>
      </div>
      <div className="shell grid gap-12 pt-12 pb-24 md:pb-36 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <Rise>
          <p className="max-w-[44ch] text-lg leading-relaxed text-ash">Weddings, birthdays, launches and long-overdue reunions. The event center holds up to 350 guests. How many are you bringing?</p>
          <div className="mt-10">
            <label htmlFor="party" className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-7xl text-gold tabular-nums md:text-8xl">{party}</span>
              <span className="text-lg">guests at {tables} {tables === 1 ? "table" : "tables"}</span>
            </label>
            <input id="party" type="range" min={10} max={350} step={5} value={party} onChange={(e) => setParty(+e.target.value)} className="range mt-4" style={{ "--fill": `${((party - 10) / 340) * 100}%` } as React.CSSProperties} />
          </div>
          <a href="#book" className="btn-gold mt-8" onClick={() => { setGuests(party); setOccasion("Private event"); }}>
            <span className="relative">Plan an event for {party}</span>
          </a>
        </Rise>
        <Rise delay={0.1}>
          <svg viewBox="0 0 700 500" className="w-full" role="img" aria-label={`Seating plan with ${party} of 350 seats filled`}>
            {Array.from({ length: 35 }, (_, i) => <Table key={i} i={i} taken={Math.max(0, Math.min(10, party - i * 10))} />)}
          </svg>
        </Rise>
      </div>
    </section>
  );
}
