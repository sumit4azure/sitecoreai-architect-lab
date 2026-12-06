import { imagery, type EditorialImage } from "./imagery.ts";

export const categories = {
  "daily-nutrition": "Daily nutrition",
  "pantry-blends": "Pantry blends",
} as const;

export type Category = keyof typeof categories;

export type Product = {
  slug: string;
  name: string;
  category: Category;
  summary: string;
  description: string;
  format: string;
  packageSize: string;
  ingredients: string;
  image: EditorialImage;
};

export const products: readonly Product[] = [
  {
    slug: "oat-and-cocoa",
    name: "Oat & Cocoa",
    category: "daily-nutrition",
    summary: "A mellow oat drink mix with dark cocoa.",
    description: "A softly toasted oat base with an unsweetened cocoa finish. Designed for mixing with your preferred milk or plant drink.",
    format: "Drink powder",
    packageSize: "300 g pouch",
    ingredients: "Oat flour, cocoa powder, sea salt",
    image: imagery.cocoa,
  },
  {
    slug: "pear-and-ginger",
    name: "Pear & Ginger",
    category: "daily-nutrition",
    summary: "A light pear drink mix with a warm ginger finish.",
    description: "A crisp pear base with a gentle ginger note. Stir into cold water or pour over ice.",
    format: "Drink powder",
    packageSize: "240 g pouch",
    ingredients: "Pear powder, ginger powder, lemon peel",
    image: imagery.pear,
  },
  {
    slug: "toasted-seed-blend",
    name: "Toasted Seed Blend",
    category: "pantry-blends",
    summary: "A nutty blend of toasted pumpkin, sunflower, and sesame seeds.",
    description: "A savoury pantry blend for adding crunch to soups, grain bowls, and roasted vegetables.",
    format: "Seed blend",
    packageSize: "180 g pouch",
    ingredients: "Pumpkin seeds, sunflower seeds, sesame seeds, sea salt",
    image: imagery.seeds,
  },
];

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function filterProducts(query: string, category: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    const searchable = [
      product.name, product.summary, product.ingredients, categories[product.category],
    ].join(" ").toLowerCase();

    return (!category || product.category === category)
      && terms.every((term) => searchable.includes(term));
  });
}
