"use client";

import { useEffect, useRef, useState } from "react";
import { productById } from "@/lib/products";
import { useCart } from "./CartProvider";

/** Cards fade up as they scroll into view, and a short message confirms each item added. */
export function Effects() {
  // Scroll reveal: only cards still below the fold are hidden, so nothing flickers on load.
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>(".item, .xcard")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -40px 0px" }
    );
    cards.forEach((c, i) => {
      if (c.getBoundingClientRect().top < innerHeight) return;
      c.classList.add("rv");
      c.style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(c);
    });
    return () => io.disconnect();
  }, []);

  // "Added" toast: watch the order for items going up.
  const { qty } = useCart();
  const prev = useRef(qty);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  useEffect(() => {
    const up = Object.keys(qty).find((id) => (qty[id] ?? 0) > (prev.current[id] ?? 0));
    prev.current = qty;
    if (!up) return;
    setToast({ text: `${productById.get(up)?.name ?? "Item"} added`, key: Date.now() });
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [qty]);

  return (
    <div className="toast-wrap" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.key}>
          <span>✓ {toast.text}</span>
          <a href="#order" onClick={() => setToast(null)}>
            View order
          </a>
        </div>
      )}
    </div>
  );
}
