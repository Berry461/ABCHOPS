import { productById, products } from "@/lib/products";
import { money, site, waLink } from "@/lib/site";
import { QtyButtons } from "./QtyButtons";

const packages = products.filter((p) => p.category === "season");
/** Anchor for the seasonal section, e.g. "#new-year". */
export const seasonId = site.season.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Slim bar at the top of the sticky header. Hidden when site.season.active is false. */
export function SeasonBar() {
  if (!packages.length) return null;
  const from = Math.min(...packages.map((p) => p.price));
  return (
    <a className="xbar" href={`#${seasonId}`}>
      <span>{site.season.name} packages from {Number.isInteger(from) ? `£${from}` : money(from)}</span>
      <span className="xpill">
        Order now <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}

export function SeasonMenu() {
  if (!packages.length) return null;
  return (
    <section className="sec xmas" id={seasonId} aria-labelledby="xmasT">
      <h2 id="xmasT">{site.season.name} packages</h2>
      <p className="lead">Small chops, big flavour. Pick a package and add it to your order.</p>
      {site.season.orderBy && <p className="xby">Order by {site.season.orderBy}</p>}
      <div className="xgrid">
        {packages.map((p) => (
          <article className="xcard" key={p.id}>
            <h3>{p.name}</h3>
            <div className="xprice">{money(p.price).replace(".00", "")}</div>
            {p.blurb && <p className="xblurb">{p.blurb}</p>}
            <ul>
              {p.contents?.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <QtyButtons id={p.id} name={p.name} />
          </article>
        ))}
      </div>
      <div className="xmore">
        <span>Also available to pre-order:</span>
        <ul>
          {site.season.preorder.map((id) => {
            const p = productById.get(id);
            return p ? (
              <li key={id}>
                <a href={`#item-${id}`}>
                  {p.name} <span aria-hidden="true">→</span>
                </a>
              </li>
            ) : null;
          })}
        </ul>
      </div>
      <a
        className="cta xcustom"
        href={waLink(`Hello ABCHOPS, I'd like a custom ${site.season.name} package.`)}
        target="_blank"
        rel="noopener"
      >
        Ask for a custom package
      </a>
    </section>
  );
}
