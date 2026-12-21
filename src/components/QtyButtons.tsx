"use client";

import { useCart } from "./CartProvider";

export function QtyButtons({ id, name }: { id: string; name: string }) {
  const { qty, change } = useCart();
  return (
    <div className="qty">
      <button type="button" onClick={() => change(id, -1)} aria-label={`Remove one ${name}`}>
        −
      </button>
      <span>{qty[id] ?? 0}</span>
      <button type="button" onClick={() => change(id, 1)} aria-label={`Add one ${name}`}>
        +
      </button>
    </div>
  );
}
