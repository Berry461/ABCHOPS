import Image from "next/image";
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
          </div>
          <div className="stage">
            <div className="badge">
              <Image src="/img/mascot.jpg" alt="ABCHOPS snack mascots" width={335} height={298} priority />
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

      <footer>
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.tagline}
          </span>
          <span>
            Call <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a> ·{" "}
            <a href={waLink()} target="_blank" rel="noopener">
              WhatsApp us
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
