// The menu. Prices are samples: replace them with your real prices.
// `image` is a file in public/img. Leave it out to show a simple drawing instead.
// Later this list can come from a database or CMS without changing the components.

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  image?: string;
  category: "snack" | "pack";
};

export const products: Product[] = [
  { id: "springroll", name: "Springroll", unit: "per piece", price: 1.0, image: "springroll", category: "snack" },
  { id: "samosa", name: "Samosa", unit: "per piece", price: 1.0, image: "samosa", category: "snack" },
  { id: "puffpuff", name: "Puff-Puff", unit: "pack of 10", price: 3.0, image: "puffpuff", category: "snack" },
  { id: "chicken", name: "Chicken", unit: "per piece", price: 2.5, image: "chicken", category: "snack" },
  { id: "meatpie", name: "Meatpie", unit: "per piece", price: 2.5, image: "meatpie", category: "snack" },
  { id: "mosa", name: "Mosa", unit: "pack of 5", price: 3.0, category: "snack" },
  { id: "fishpie", name: "Fishpie", unit: "per piece", price: 2.5, category: "snack" },
  { id: "fishroll", name: "Fishroll", unit: "per piece", price: 2.0, category: "snack" },
  { id: "eggroll", name: "Eggroll", unit: "per piece", price: 2.5, category: "snack" },

  { id: "cup", name: "Small chops cup", unit: "puff-puff, springroll, chicken, garnish", price: 5.0, image: "cup", category: "pack" },
  { id: "box", name: "Gift box", unit: "meat pie, puff-puff, samosa, springroll", price: 8.0, image: "box", category: "pack" },
  { id: "cone", name: "Small chops cone", unit: "chicken, springroll, samosa", price: 6.0, image: "cone", category: "pack" },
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
