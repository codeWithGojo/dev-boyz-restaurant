"use client";

import Image from "next/image";
import { useState } from "react";
import { kitchens } from "@/lib/content";
import { Lines, Rise } from "./ui";

/** Three panels that open like oven doors: sideways on desktop, downwards on phones. */
export default function Kitchens() {
  const [active, setActive] = useState(0);
  return (
    <section id="kitchens" className="shell pt-28 pb-24 md:pt-44 md:pb-36">
      <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Lines lines={["Three fires.", "One house."]} className="h-section" />
        <Rise delay={0.15}>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ash">Dev Boyz cooks three cuisines, each over its own flame. Order from one, or put all three on the same table.</p>
        </Rise>
      </div>
      <Rise className="flex flex-col gap-2.5 lg:h-[min(40rem,78vh)] lg:min-h-[30rem] lg:flex-row">
        {kitchens.map((k, i) => {
          const on = i === active;
          return (
            <div
              key={k.id}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={`relative min-w-0 overflow-hidden rounded-2xl transition-[flex-grow,height] duration-[900ms] ease-house lg:h-auto lg:basis-0 ${on ? "h-[30rem] lg:grow-[4.5]" : "h-24 lg:grow"}`}
            >
              <Image src={k.photo} alt="" fill sizes="(min-width: 1024px) 70vw, 100vw" className={`object-cover transition-[scale,filter] duration-[1200ms] ease-house ${on ? "scale-100" : "scale-110 brightness-[0.55] saturate-50"}`} />
              <div className={`absolute inset-0 bg-[linear-gradient(0deg,#0e0d0cf5,#0e0d0cb3_38%,transparent_75%)] transition-opacity duration-700 ${on ? "" : "opacity-40"}`} />
              <h3 className="absolute inset-0">
                <button type="button" aria-expanded={on} aria-controls={`kitchen-${k.id}`} onClick={() => setActive(i)} className="size-full rounded-2xl text-left -outline-offset-4">
                  <span className={`absolute left-6 text-3xl whitespace-nowrap transition-all duration-700 ease-house [text-shadow:0_1px_14px_#000a] ${on ? "top-6 lg:top-8 lg:left-8 lg:text-4xl" : "top-8 lg:top-[calc(100%-4rem)] lg:left-5 lg:text-2xl"}`}>{k.name}</span>
                </button>
              </h3>
              <div id={`kitchen-${k.id}`} inert={!on} className={`pointer-events-none absolute bottom-0 left-0 w-[calc(100vw-2.5rem)] max-w-[36rem] p-6 transition-[opacity,translate] ease-house lg:p-8 ${on ? "opacity-100 delay-300 duration-700" : "translate-y-5 opacity-0 duration-200"}`}>
                <p className="font-medium text-flare">{k.fire}</p>
                <p className="mt-2 text-lg leading-relaxed">{k.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {k.dishes.map((d) => <li key={d} className="rounded-full border border-bone/25 bg-coal/40 px-3.5 py-1.5 text-sm backdrop-blur-md">{d}</li>)}
                </ul>
              </div>
            </div>
          );
        })}
      </Rise>
    </section>
  );
}
