"use client";

import { useCart } from "./CartProvider";

/** "Add to order" until the item is in the order, then a − n + stepper. */
export function QtyButtons({ id, name }: { id: string; name: string }) {
  const { qty, change } = useCart();
  const n = qty[id] ?? 0;
  if (!n)
    return (
      <button type="button" className="add" onClick={() => change(id, 1)} aria-label={`Add ${name} to order`}>
        Add to order
      </button>
    );
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" onClick={() => change(id, -1)} aria-label={`Remove one ${name}`}>
        −
      </button>
      <span aria-live="polite">{n}</span>
      <button type="button" onClick={() => change(id, 1)} aria-label={`Add one ${name}`}>
        +
      </button>
    </div>
  );
}
