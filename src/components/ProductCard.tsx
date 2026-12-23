"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { money } from "@/lib/site";
import { useCart } from "./CartProvider";
import { QtyButtons } from "./QtyButtons";
import { SnackArt } from "./SnackArt";

export function ProductCard({ p }: { p: Product }) {
  const { qty } = useCart();
  return (
    <article id={`item-${p.id}`} className={`item${qty[p.id] ? " on" : ""}`}>
      <div className="pic">
        {p.image ? (
          <Image src={`/img/${p.image}.jpg`} alt={p.name} fill sizes="(max-width:520px) 92vw, 420px" />
        ) : (
          <SnackArt id={p.id} label={p.name} />
        )}
      </div>
      <div className="body">
        <div className="top">
          <h3>{p.name}</h3>
          <span className="price">{money(p.price)}</span>
        </div>
        <p className="unit">{p.unit}</p>
        <div className="buy">
          <QtyButtons id={p.id} name={p.name} />
        </div>
      </div>
    </article>
  );
}
