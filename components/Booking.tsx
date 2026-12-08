"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useHouse } from "./Providers";
import { ease, Lines, Magnetic, OrderButton, Rise } from "./ui";

const times = ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];
const occasions = ["Table for dinner", "Table for lunch", "Sunday buffet", "Private event"];
const label = "block text-sm text-ash";

export default function Booking() {
  const { guests, setGuests, occasion, setOccasion } = useHouse();
  const [today, setToday] = useState<string>();
  const [done, setDone] = useState<{ name: string; summary: string } | null>(null);

  // Set after mount: the visitor's date can differ from the build date.
  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    // Demo only: send `f` to your booking API or WhatsApp here.
    const date = new Date(`${f.get("date")}T12:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    setDone({ name: String(f.get("name")).trim().split(" ")[0], summary: `${occasion}, ${guests} ${guests === 1 ? "guest" : "guests"}, ${date} at ${f.get("time")}.` });
  };

  return (
    <section id="book" className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -bottom-1/2 left-0 size-[60rem] -translate-x-1/3 rounded-full bg-[radial-gradient(circle,#e8682c38,transparent_65%)]" />
      <div className="shell relative grid gap-14 py-24 md:py-36 lg:grid-cols-2 lg:gap-24">
        <div>
          <Lines lines={["Come", "as you are"]} className="h-section" />
          <Rise delay={0.1}>
            <p className="mt-7 max-w-[38ch] text-lg leading-relaxed text-ash">We&rsquo;re open Monday to Sunday. Book a table, or stay on the sofa and let the food come to you.</p>
            <Magnetic className="mt-8"><OrderButton /></Magnetic>
          </Rise>
        </div>
        <Rise className="min-w-0 rounded-3xl border border-bone/12 bg-bone/[0.045] p-6 backdrop-blur-xl sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.div key="done" role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }} className="flex min-h-[26rem] flex-col justify-center">
                <h3 className="text-5xl break-words text-gold">See you soon, {done.name}.</h3>
                <p className="mt-5 text-lg leading-relaxed">{done.summary}</p>
                <p className="mt-3 text-ash">This is a demo, so no booking was sent.</p>
                <button type="button" onClick={() => setDone(null)} className="btn-line mt-8 self-start">Make another booking</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="grid grid-cols-2 gap-x-6 gap-y-6">
                <h3 className="col-span-2 mb-1 text-4xl">Book a table</h3>
                <label className="max-sm:col-span-2"><span className={label}>Name</span><input className="field" name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" /></label>
                <label className="max-sm:col-span-2"><span className={label}>Phone</span><input className="field" name="phone" type="tel" autoComplete="tel" required pattern="[0-9+\s\(\)\-]{7,20}" title="Enter a valid phone number" /></label>
                <label className="col-span-2"><span className={label}>Occasion</span>
                  <select className="field" name="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>{occasions.map((o) => <option key={o}>{o}</option>)}</select>
                </label>
                <label className="max-sm:col-span-2"><span className={label}>Date</span><input className="field" name="date" type="date" min={today} required /></label>
                <div className="grid grid-cols-2 gap-6 max-sm:col-span-2">
                  <label><span className={label}>Time</span><select className="field" name="time" defaultValue="19:00">{times.map((t) => <option key={t}>{t}</option>)}</select></label>
                  <label><span className={label}>Guests</span><input className="field" name="guests" type="number" inputMode="numeric" min={1} max={350} required value={guests || ""} onChange={(e) => setGuests(+e.target.value)} /></label>
                </div>
                <button className="btn-gold col-span-2 mt-3"><span className="relative">Book it</span></button>
              </motion.form>
            )}
          </AnimatePresence>
        </Rise>
      </div>
    </section>
  );
}
