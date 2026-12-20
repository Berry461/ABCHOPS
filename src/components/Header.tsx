"use client";

import Image from "next/image";
import { useCart } from "./CartProvider";

export function Header() {
  const { count } = useCart();
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="ABCHOPS home">
          <Image src="/img/wordmark.jpg" alt="ABCHOPS" width={354} height={60} priority style={{ width: "auto" }} />
        </a>
        <nav aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#packs">Packs</a>
          <a href="#events">Events</a>
        </nav>
        <button className="cartbtn" type="button" onClick={() => document.getElementById("order")?.scrollIntoView()}>
          Order · {count}
        </button>
      </div>
    </header>
  );
}
