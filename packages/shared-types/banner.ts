export type Banner = {
  heading: string;
  body: string;
  cta: { label: string; href: string };
  seoTitle: string;
  seoDescription: string;
};

export const initialBanner: Banner = {
  heading: "Thoughtfully blended for every day.",
  body: "Discover drink mixes and pantry blends built around familiar ingredients and distinctive flavours.",
  cta: { label: "Explore the catalogue", href: "/products" },
  seoTitle: "Alderwell nutrition and pantry blends",
  seoDescription: "Discover Alderwell's fictional collection of drink mixes and pantry blends.",
};
