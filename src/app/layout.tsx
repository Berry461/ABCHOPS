import type { Metadata } from "next";
// Montserrat: static weights render sharper on Windows than a variable font, and match the logo wordmark.
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ABCHOPS – Naija small chops, ordered online",
  description:
    "Order Nigerian small chops online from ABCHOPS: springrolls, samosa, puff-puff, chicken, meat pie and party packs for events.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Sets light or dark before the page paints: the visitor's saved choice, else their device setting. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        {/* Loading screen: shown once per visit (browser session), removed as soon as the page has loaded. */}
        <div id="splash" aria-hidden="true">
          <div className="splash-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo.jpg" alt="" width={340} height={356} />
          </div>
          <div className="splash-spin" />
          <p>Loading delicious small chops…</p>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement,s=document.getElementById("splash");try{if(sessionStorage.getItem("splash")){d.dataset.splash="done";return}sessionStorage.setItem("splash","1")}catch(e){}var t0=Date.now(),gone=false;function hide(){if(gone)return;gone=true;setTimeout(function(){s&&s.classList.add("out");setTimeout(function(){d.dataset.splash="done";dispatchEvent(new Event("splashdone"))},400)},Math.max(0,700-(Date.now()-t0)))}if(document.readyState==="complete")hide();else addEventListener("load",hide);setTimeout(hide,2500)})()`,
          }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
