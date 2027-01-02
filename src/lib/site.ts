// Shop-wide settings. Edit these to change what the site shows.
export const site = {
  name: "ABCHOPS",
  area: "Sunderland, UK", // shown in the hero
  tagline: "Yummy Naija taste of small chops",
  phone: "+44 7711 050449", // shown in the footer
  whatsapp: "447711050449", // country code, no +
  currency: "GBP",
  locale: "en-GB",
  // Seasonal packages (New Year now; change name and the packages in products.ts for the next season).
  // Set active to false after the season: the banner, section, popup and packages all disappear.
  // orderBy is shown to customers when filled in, e.g. "Tuesday 22 December, 6pm".
  // preorder: menu item ids shown as "also available to pre-order" buttons in the seasonal section.
  season: {
    active: true as boolean,
    name: "New Year" as string,
    orderBy: "" as string,
    preorder: ["meatpie", "meatpie-small", "fishroll", "eggroll"] as string[],
  },
  // Delivery fees in pounds. localAreas are the postcode areas charged the local (Sunderland) fee.
  delivery: { local: 5, outside: 10, localAreas: ["SR1", "SR2", "SR3", "SR4", "SR5", "SR6"] as string[] },
  bankDetails: "Account name: Abchops · Sort code: 04-00-05 · Account no: 48900111",
  paymentOptions: ["Bank transfer", "Cash on delivery / collection"],
} as const;

/** Delivery fee for a UK postcode, or null if it isn't a full postcode. Used by the page and the server. */
export function deliveryFee(postcode: string): number | null {
  const pc = postcode.toUpperCase().replace(/\s/g, "");
  if (!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(pc)) return null;
  return site.delivery.localAreas.includes(pc.slice(0, -3)) ? site.delivery.local : site.delivery.outside;
}

export const money = (n: number) =>
  new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency }).format(n);

export const waLink = (text = "") =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
