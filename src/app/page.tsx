import Image from "next/image";
import { ChristmasMenu } from "@/components/ChristmasMenu";
import { ChristmasPopup } from "@/components/ChristmasPopup";
import { Effects } from "@/components/Effects";
import { EventForm } from "@/components/EventForm";
import { Header } from "@/components/Header";
import { OrderPanel } from "@/components/OrderPanel";
import { ProductCard } from "@/components/ProductCard";
import { gallery, products } from "@/lib/products";
import { site, waLink } from "@/lib/site";

export default function Home() {
  const snacks = products.filter((p) => p.category === "snack");
  const packs = products.filter((p) => p.category === "pack");

  return (
    <>
      <Header />

      <section className="hero" id="top">
        <div className="wrap">
          <div>
            <h1>
              Naija small chops, <b>made with love</b>
            </h1>
            <p>
              Puff-puff, springrolls, samosa, peppered chicken and pies, in cups, boxes and party trays. Order for
              yourself or book us for your wedding, birthday or office event.
            </p>
            <div className="ctas">
              <a className="cta" href="#menu">
                Order now
              </a>
              <a className="cta alt" href="#events">
                Book for an event
              </a>
            </div>
            <ul className="chips">
              <li>Freshly made</li>
              <li>Delivery &amp; collection</li>
              <li>{site.area}</li>
            </ul>
          </div>
          <div className="stage">
            <div className="badge">
              <Image src="/img/logo.jpg" alt="ABCHOPS logo: smiling samosa, springroll and puff-puff" width={340} height={356} priority />
            </div>
            <div className="phone">
              <video
                src="/video/cones.mp4"
                poster="/video/cones.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Small chops cones being garnished"
              />
            </div>
          </div>
        </div>
      </section>

      <main>
        <div className="wrap">
          <div>
            <ChristmasMenu />
            <section className="sec" id="menu" aria-labelledby="menuT">
              <h2 id="menuT">Menu</h2>
              <p className="lead">Pick single snacks and mix your own order.</p>
              <div className="grid">
                {snacks.map((p) => (
                  <ProductCard key={p.id} p={p} />
                ))}
              </div>
            </section>
            <section className="sec" id="packs" aria-labelledby="packsT">
              <h2 id="packsT">Small chops packs</h2>
              <p className="lead">
                Ready-made mixes of puff-puff, springroll, samosa and chicken, great for gifts and parties.
              </p>
              <div className="grid">
                {packs.map((p) => (
                  <ProductCard key={p.id} p={p} />
                ))}
              </div>
            </section>
          </div>
          <OrderPanel />
        </div>
      </main>

      <section className="events" id="events" aria-labelledby="evT">
        <div className="wrap">
          <h2 id="evT">
            Weddings, birthdays and office events, <b>we cater them all</b>
          </h2>
          <p className="lead">
            Individually packed cups, cones and boxes with fresh garnish, and custom stickers with your names, photo
            or logo. Tell us your date and guest numbers and we&apos;ll send you a quote.
          </p>
          <div className="ev">
            <div className="gal">
              {gallery.map((g) =>
                g.video ? (
                  <div className="tall" key={g.video}>
                    <video
                      src={`/video/${g.video}.mp4`}
                      poster={`/video/${g.video}.jpg`}
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label={g.alt}
                    />
                  </div>
                ) : (
                  <Image
                    key={g.image}
                    src={`/img/${g.image}.jpg`}
                    alt={g.alt}
                    width={400}
                    height={400}
                    sizes="(max-width:520px) 50vw, 260px"
                  />
                )
              )}
            </div>
            <EventForm />
          </div>
        </div>
      </section>

      <Effects />
      <ChristmasPopup />

      <footer>
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.tagline}
          </span>
          <span className="contact">
            <a className="tip" data-tip="Click to call us" href={`tel:${site.phone.replace(/\s/g, "")}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
              </svg>
              {site.phone}
            </a>
            <a className="tip" data-tip="Click to chat on WhatsApp" href={waLink()} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z" />
              </svg>
              WhatsApp us
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
