"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { money } from "@/lib/site";
import { useCart } from "./CartProvider";
import { QtyButtons } from "./QtyButtons";
import { SnackArt } from "./SnackArt";

export function ProductCard({ p }: { p: Product }) {
  const { qty } = useCart();
  const n = qty[p.id] ?? 0;
  return (
    <article className={`item${n > 0 ? " on" : ""}`}>
      <div className="pic">
        {p.image ? (
          <Image src={`/img/${p.image}.jpg`} alt={p.name} fill sizes="(max-width:520px) 50vw, 260px" />
        ) : (
          <SnackArt id={p.id} label={p.name} />
        )}
      </div>
      <div className="body">
        <h3>{p.name}</h3>
        <div className="unit">{p.unit}</div>
        <div className="row">
          <span className="price">{money(p.price)}</span>
          <QtyButtons id={p.id} name={p.name} />
        </div>
      </div>
    </article>
  );
}
