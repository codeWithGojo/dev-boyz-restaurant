"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { dishes, naira } from "@/lib/content";
import { useHouse } from "./Providers";

export default function OrderSheet() {
  const ref = useRef<HTMLDialogElement>(null);
  const { cart, count, setQty, clearCart, orderOpen, setOrderOpen, lockScroll } = useHouse();
  const [placed, setPlaced] = useState<number | null>(null);
  const total = dishes.reduce((sum, d) => sum + d.price * (cart[d.id] ?? 0), 0);

  useEffect(() => {
    if (!orderOpen) return;
    const dialog = ref.current;
    setPlaced(null);
    dialog?.showModal();
    lockScroll(true);
    return () => {
      dialog?.close();
      lockScroll(false);
    };
  }, [orderOpen, lockScroll]);

  const close = () => setOrderOpen(false);

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="order-title" onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-4 pr-3 pl-6">
          <h2 id="order-title" className="text-3xl">Your order</h2>
          <button type="button" onClick={close} aria-label="Close order" className="grid size-12 place-items-center rounded-full -outline-offset-4 hover:text-flare">
            <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="m5 5 14 14M19 5 5 19" /></svg>
          </button>
        </div>
        {placed !== null ? (
          <div role="status" className="flex flex-1 flex-col justify-center px-6 pb-20">
            <p className="font-display text-5xl leading-none text-gold">The fires are lit.</p>
            <p className="mt-5 text-lg">Your order came to {naira(placed)}.</p>
            <p className="mt-2 text-ash">This is a demo, so nothing was sent or charged.</p>
            <button type="button" onClick={close} className="btn-line mt-8 self-start">Back to the site</button>
          </div>
        ) : (
          <>
            <ul data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6">
              {dishes.map((d) => {
                const qty = cart[d.id] ?? 0;
                return (
                  <li key={d.id} className="flex items-center gap-4 border-b border-line py-3.5">
                    <Image src={d.photo} alt="" width={96} height={96} className="size-16 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1"><p className="leading-snug font-medium">{d.name}</p><p className="text-ash tabular-nums">{naira(d.price)}</p></div>
                    <div className="flex items-center">
                      {qty > 0 && (
                        <>
                          <button type="button" aria-label={`Remove one ${d.name}`} onClick={() => setQty(d.id, qty - 1)} className="size-11 rounded-full text-2xl leading-none hover:text-flare">&minus;</button>
                          <span className="w-5 text-center tabular-nums">{qty}</span>
                        </>
                      )}
                      <button type="button" aria-label={`Add ${d.name}`} onClick={() => setQty(d.id, qty + 1)} className="size-11 rounded-full text-2xl leading-none text-gold hover:text-flare">+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line p-6">
              <p className="mb-4 flex items-baseline justify-between text-lg"><span>{count ? `${count} ${count === 1 ? "item" : "items"}` : "Add something tasty"}</span><span className="text-2xl font-semibold tabular-nums">{naira(total)}</span></p>
              <button type="button" disabled={!count} onClick={() => { setPlaced(total); clearCart(); }} className="btn-gold w-full disabled:pointer-events-none disabled:opacity-40"><span className="relative">Place order</span></button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
