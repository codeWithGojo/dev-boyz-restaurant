import { marquee } from "@/lib/content";
import { Counter, Rise } from "./ui";

export function Numbers() {
  return (
    <section aria-label="Dev Boyz in numbers" className="shell py-20 md:py-32">
      <Rise>
        <p className="max-w-[21em] font-display text-[clamp(2rem,4.9vw,4.6rem)] leading-[1.16] tracking-[-0.01em]">
          Room for <Counter to={350} /> guests. <Counter to={60} suffix="+" /> dishes every Sunday. <Counter to={35} /> points to a free buffet. And the <span className="text-gold">#1</span> rule in the house: come as you are.
        </p>
      </Rise>
    </section>
  );
}

export function Marquee() {
  return (
    <div className="marquee-wrap overflow-hidden border-y border-line py-8 md:py-12" aria-hidden>
      {marquee.map((row, r) => (
        <div key={r} className={`marquee ${r ? "rev text-bone/35" : ""}`}>
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {row.map((d) => <span key={d} className="pr-[0.7em] font-display text-[clamp(2.6rem,6.5vw,6rem)] leading-[1.25] whitespace-nowrap transition-colors duration-300 hover:text-gold">{d}</span>)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
