"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import { useCart } from "./CartProvider";

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="ABCHOPS home">
          <Image src="/img/logo.jpg" alt="ABCHOPS" width={340} height={356} priority />
        </a>
        <nav id="mainnav" aria-label="Main" className={open ? "open" : undefined} onClick={() => setOpen(false)}>
          {site.christmas.active && <a href="#christmas">Christmas</a>}
          <a href="#menu">Menu</a>
          <a href="#packs">Packs</a>
          <a href="#events">Events</a>
        </nav>
        <button className="cartbtn" type="button" onClick={() => document.getElementById("order")?.scrollIntoView()}>
          Order · {count}
        </button>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="mainnav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
      </div>
    </header>
  );
}
