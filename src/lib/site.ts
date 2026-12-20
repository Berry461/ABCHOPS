// Shop-wide settings. Edit these to change what the site shows.
export const site = {
  name: "ABCHOPS",
  tagline: "Yummy Naija taste of small chops",
  phone: "07711 050449", // shown in the footer
  whatsapp: "447448555926", // country code, no +
  currency: "GBP",
  locale: "en-GB",
  deliveryFee: 5, // flat fee in pounds; 0 for free delivery
  bankDetails: "Account name: ABCHOPS · Sort code: __-__-__ · Account no: ________",
  paymentOptions: ["Bank transfer", "Cash on delivery / collection"],
} as const;

export const money = (n: number) =>
  new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency }).format(n);

export const waLink = (text = "") =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
