"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { products } from "@/lib/products";
import { money, site, waLink } from "@/lib/site";
import { seasonId } from "./SeasonMenu";

const packages = products.filter((p) => p.category === "season");

/**
 * Pops up the seasonal packages once per visit (browser session), after the loading screen.
 * Hidden when site.season.active is false, and skipped when the visitor arrives on a link to a section.
 */
export function SeasonPopup() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!packages.length || location.hash) return;
    try {
      if (sessionStorage.getItem("xpopup")) return;
    } catch {}
    let timer: ReturnType<typeof setTimeout>;
    const open = () => {
      timer = setTimeout(() => {
        const d = ref.current;
        if (!d || d.open || document.querySelector("dialog[open]")) return;
        d.showModal();
        try {
          sessionStorage.setItem("xpopup", "1");
        } catch {}
      }, 900);
    };
    if (document.documentElement.dataset.splash === "done") open();
    else addEventListener("splashdone", open, { once: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("splashdone", open);
    };
  }, []);

  if (!packages.length) return null;
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="xpop"
      aria-labelledby="xpopT"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="xpop-pic">
        <Image src="/img/g-boxes.jpg" alt="Boxes of ABCHOPS small chops" fill sizes="440px" />
        <button type="button" className="xpop-x" aria-label="Close" onClick={close}>
          ×
        </button>
      </div>
      <div className="xpop-body">
        <h2 id="xpopT">{site.season.name} packages</h2>
        <p className="xpop-sub">Now taking orders{site.season.orderBy ? ` until ${site.season.orderBy}` : ""}</p>
        <ul>
          {packages.map((p) => (
            <li key={p.id}>
              <span>
                <b>{p.name}</b>
                <small>{p.contents?.slice(0, 3).join(", ")} and more</small>
              </span>
              <span className="xpop-price">{money(p.price).replace(".00", "")}</span>
            </li>
          ))}
        </ul>
        <a
          className="xpop-go"
          href={`#${seasonId}`}
          onClick={close}
        >
          Order now
        </a>
        <p className="xpop-foot">
          Planning a party or office event?{" "}
          <a href="#events" onClick={close}>
            Get a quote
          </a>{" "}
          or{" "}
          <a href={waLink(`Hello ABCHOPS, I'd like a custom ${site.season.name} package.`)} target="_blank" rel="noopener">
            ask for a custom package
          </a>
          .
        </p>
      </div>
    </dialog>
  );
}
