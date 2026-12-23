"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChristmasBar } from "./ChristmasMenu";
import { site } from "@/lib/site";
import { useCart } from "./CartProvider";

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Share the sticky header's height (banner + nav) with the CSS, for jump links and the sticky order panel.
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty("--header-h", `${Math.round(el.offsetHeight)}px`)
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <header ref={ref} className={scrolled ? "scrolled" : undefined}>
      <ChristmasBar />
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
          Order · <span className="bump" key={count}>{count}</span>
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
