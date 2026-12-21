import { products } from "@/lib/products";
import { money, site, waLink } from "@/lib/site";
import { QtyButtons } from "./QtyButtons";

const packages = products.filter((p) => p.category === "christmas");

/** Slim bar above the header. Hidden when site.christmas.active is false. */
export function ChristmasBar() {
  if (!packages.length) return null;
  return (
    <a className="xbar" href="#christmas">
      <span>
        Christmas packages from {money(Math.min(...packages.map((p) => p.price)))} <b>Order now</b>
      </span>
    </a>
  );
}

export function ChristmasMenu() {
  if (!packages.length) return null;
  return (
    <section className="sec xmas" id="christmas" aria-labelledby="xmasT">
      <h2 id="xmasT">Christmas premium packages</h2>
      <p className="lead">Small chops, big flavour. Pick a package and add it to your order.</p>
      {site.christmas.orderBy && <p className="xby">Order by {site.christmas.orderBy}</p>}
      <div className="xgrid">
        {packages.map((p) => (
          <article className="xcard" key={p.id}>
            <h3>{p.name.replace("Christmas ", "")}</h3>
            <div className="xprice">{money(p.price).replace(".00", "")}</div>
            <ul>
              {p.contents?.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <QtyButtons id={p.id} name={p.name} />
          </article>
        ))}
      </div>
      <p className="xmore">
        Meat pie, fish roll and egg roll are also available to pre-order <a href="#menu">from the menu</a>.
      </p>
      <a
        className="cta xcustom"
        href={waLink("Hello ABCHOPS, I'd like a custom Christmas package.")}
        target="_blank"
        rel="noopener"
      >
        Ask for a custom package
      </a>
    </section>
  );
}
