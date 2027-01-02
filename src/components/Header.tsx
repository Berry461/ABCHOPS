"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SeasonBar, seasonId } from "./SeasonMenu";
import { site } from "@/lib/site";
import { useCart } from "./CartProvider";

/** Flips light/dark and remembers the choice. The first paint is set by the script in layout.tsx. */
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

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
      <SeasonBar />
      <div className="wrap">
        <a className="logo" href="#top" aria-label="ABCHOPS home">
          <Image src="/img/logo.jpg" alt="ABCHOPS" width={340} height={356} priority />
        </a>
        <nav id="mainnav" aria-label="Main" className={open ? "open" : undefined} onClick={() => setOpen(false)}>
          {site.season.active && <a href={`#${seasonId}`}>{site.season.name}</a>}
          <a href="#menu">Menu</a>
          <a href="#packs">Packs</a>
          <a href="#events">Events</a>
        </nav>
        <button
          className="themebtn"
          type="button"
          aria-label="Switch between light and dark mode"
          title="Light / dark mode"
          onClick={toggleTheme}
        >
          {/* Both icons are drawn; the CSS shows the moon in light mode and the sun in dark mode. */}
          <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
          </svg>
          <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </svg>
        </button>
        <button
          className="cartbtn"
          type="button"
          aria-label={`View your order, ${count} ${count === 1 ? "item" : "items"}`}
          title="View your order"
          onClick={() => document.getElementById("order")?.scrollIntoView()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2.2l2.3 10.4a1.6 1.6 0 0 0 1.6 1.2h8.3a1.6 1.6 0 0 0 1.5-1.1L21 8H6.3" />
            <circle cx="9.5" cy="19.6" r="1.4" />
            <circle cx="17.2" cy="19.6" r="1.4" />
          </svg>
          {count > 0 && (
            <span className="cartcount bump" key={count}>
              {count > 99 ? "99+" : count}
            </span>
          )}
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
