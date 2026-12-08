import { nav, site, socials } from "@/lib/content";

export default function Footer() {
  const link = "inline-block py-1.5 transition-colors hover:text-flare";
  return (
    <footer className="overflow-hidden border-t border-line pt-16 pb-24 sm:pb-8">
      <div className="shell">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <p className="text-lg leading-relaxed">{site.full}<br />{site.region}<br /><span className="text-ash">Open Monday to Sunday</span></p>
          <nav aria-label="Footer"><ul>{[...nav, { href: "#loyalty", label: "Loyalty" }, { href: "#book", label: "Book a table" }].map((l) => <li key={l.href}><a href={l.href} className={link}>{l.label}</a></li>)}</ul></nav>
          <ul aria-label="Social media">{socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className={link}>{s.label}</a></li>)}</ul>
        </div>
        <p aria-hidden className="mt-14 text-center font-display text-[clamp(4rem,21vw,21rem)] leading-[1.05] tracking-[-0.03em] whitespace-nowrap text-gold">{site.name}</p>
        <p className="mt-8 text-sm text-ash">Demo website. Menu prices and house details are placeholders. Photos from Unsplash.</p>
      </div>
    </footer>
  );
}
