"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { products } from "@/lib/products";
import { deliveryFee } from "@/lib/site";

type Mode = "Delivery" | "Collection";
type CartCtx = {
  qty: Record<string, number>;
  change: (id: string, delta: number) => void;
  clear: () => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  postcode: string;
  setPostcode: (p: string) => void;
  lines: { id: string; name: string; qty: number; line: number }[];
  count: number;
  subtotal: number;
  delivery: number | null; // null until a full postcode is entered
  total: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [mode, setMode] = useState<Mode>("Delivery");
  const [postcode, setPostcode] = useState("");

  const value = useMemo<CartCtx>(() => {
    const lines = products
      .filter((p) => (qty[p.id] ?? 0) > 0)
      .map((p) => ({ id: p.id, name: p.name, qty: qty[p.id], line: qty[p.id] * p.price }));
    const subtotal = lines.reduce((a, l) => a + l.line, 0);
    const delivery = mode === "Delivery" ? deliveryFee(postcode) : 0;
    return {
      qty,
      change: (id, d) => setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + d) })),
      clear: () => {
        setQty({});
        setPostcode("");
      },
      mode,
      setMode,
      postcode,
      setPostcode,
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal,
      delivery,
      total: subtotal + (lines.length ? (delivery ?? 0) : 0),
    };
  }, [qty, mode, postcode]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
