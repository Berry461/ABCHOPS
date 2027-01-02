import { site } from "./site";

// The menu. Prices confirmed by the client (December 2026).
// `image` is a file in public/img. Leave it out to show a simple drawing instead.
// Later this list can come from a database or CMS without changing the components.

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  image?: string;
  category: "snack" | "pack" | "season";
  blurb?: string; // one-line description of a seasonal package
  contents?: string[]; // what is inside a seasonal package
};

// New Year packages, prices and contents from the client (January 2027). Shown while site.season.active.
const season: Product[] = [
  {
    id: "ny-big", name: "Big Celebration Pack", unit: "package", price: 70, category: "season",
    blurb: "The perfect choice for celebrations, parties and special occasions.",
    contents: ["22 spring rolls", "22 samosas", "20 chicken", "30 puff-puff", "20 mosa"],
  },
  {
    id: "ny-party", name: "Party Treat", unit: "package", price: 40, category: "season",
    blurb: "More bites, more enjoyment. Great for sharing.",
    contents: ["11 spring rolls", "11 samosas", "10 chicken", "30 puff-puff", "20 mosa"],
  },
  {
    id: "ny-mini", name: "Mini Treat", unit: "package", price: 25, category: "season",
    blurb: "Perfect for personal treats and small family gatherings.",
    contents: ["5 spring rolls", "5 samosas", "4 chicken", "30 puff-puff", "20 mosa"],
  },
];

export const products: Product[] = [
  ...(site.season.active ? season : []),

  { id: "springroll", name: "Springroll", unit: "per piece", price: 0.9, image: "springroll", category: "snack" },
  { id: "samosa", name: "Samosa", unit: "per piece", price: 0.9, image: "samosa", category: "snack" },
  { id: "puffpuff", name: "Puff-Puff", unit: "pack of 10", price: 3.0, image: "puffpuff", category: "snack" },
  { id: "chicken", name: "Chicken", unit: "per piece", price: 0.9, image: "chicken", category: "snack" },
  { id: "meatpie", name: "Big meat pie", unit: "per piece", price: 2.5, image: "meatpie", category: "snack" },
  { id: "meatpie-small", name: "Small meat pie", unit: "per piece", price: 1.5, image: "meatpie", category: "snack" },
  { id: "mosa", name: "Mosa", unit: "pack of 5", price: 3.0, image: "mosa", category: "snack" },
  { id: "fishpie", name: "Fish pie", unit: "baked, per piece", price: 2.0, image: "fishpie", category: "snack" },
  { id: "fishroll", name: "Fish roll", unit: "fried, per piece", price: 1.5, image: "fishroll", category: "snack" },
  { id: "eggroll", name: "Egg roll", unit: "per piece", price: 1.5, image: "eggroll", category: "snack" },

  { id: "pack-bigpie", name: "Small chops pack + big meat pie", unit: "springroll, samosa, chicken, mosa, puff-puff and a big meat pie", price: 6.5, image: "smallchops-pack", category: "pack" },
  { id: "pack-smallpie", name: "Small chops pack + small meat pie", unit: "springroll, samosa, chicken, mosa, puff-puff and a small meat pie", price: 6.0, image: "smallchops-pack", category: "pack" },
  { id: "pack", name: "Small chops pack", unit: "springroll, samosa, chicken, mosa and puff-puff", price: 4.5, image: "smallchops-pack", category: "pack" },
  { id: "cup", name: "Small chops cup", unit: "puff-puff, springroll, chicken, garnish", price: 5.0, image: "cup", category: "pack" },
  { id: "tray", name: "Foil tray", unit: "puff-puff, springroll, chicken", price: 6.0, image: "tray", category: "pack" },
  { id: "partybox", name: "Party box", unit: "mixed platter, feeds 6–8", price: 35.0, image: "partybox", category: "pack" },
];

export const productById = new Map(products.map((p) => [p.id, p]));

export const gallery: { image?: string; video?: string; alt: string }[] = [
  { image: "g-topdown", alt: "Small chops cups with cucumber and strawberry garnish" },
  { video: "boxes", alt: "ABCHOPS pink gift boxes being packed" },
  { image: "g-table", alt: "Round table of small chops cups with strawberries" },
  { image: "g-cups", alt: "Cups of chicken, springroll and puff-puff" },
  { image: "g-garnish", alt: "Garnished small chops cups" },
  { image: "g-cones", alt: "Kraft cones with chicken and springrolls" },
  { image: "g-trays", alt: "Foil trays of small chops" },
  { image: "g-boxes", alt: "Rows of branded ABCHOPS boxes" },
];
