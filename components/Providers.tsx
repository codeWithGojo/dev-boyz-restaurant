"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

type House = {
  cart: Record<string, number>;
  count: number;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  orderOpen: boolean;
  setOrderOpen: (open: boolean) => void;
  guests: number;
  setGuests: (n: number) => void;
  occasion: string;
  setOccasion: (o: string) => void;
  /** Freeze page scrolling while an overlay is open. */
  lockScroll: (locked: boolean) => void;
};

const Ctx = createContext<House | null>(null);

export function useHouse() {
  const house = useContext(Ctx);
  if (!house) throw new Error("useHouse must be used inside <Providers>");
  return house;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderOpen, setOrderOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Table for dinner");
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  const lockScroll = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenis.current?.stop();
    else lenis.current?.start();
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart(({ [id]: _, ...rest }) => (qty > 0 ? { ...rest, [id]: Math.min(qty, 50) } : rest));
  }, []);
  const clearCart = useCallback(() => setCart({}), []);

  const value = useMemo(
    () => ({
      cart, setQty, clearCart, orderOpen, setOrderOpen, guests, setGuests, occasion, setOccasion, lockScroll,
      count: Object.values(cart).reduce((a, b) => a + b, 0),
    }),
    [cart, setQty, clearCart, orderOpen, guests, occasion, lockScroll],
  );

  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Ctx.Provider>
  );
}
