import { initialBanner, type Banner } from "../../../packages/shared-types/banner.ts";

export const brand = { name: "Alderwell", description: "Fictional nutrition and pantry products" };

export type HomeBlock =
  | { id: string; kind: "hero"; data: Banner }
  | { id: string; kind: "featured"; data: { heading: string; slugs: string[] } };

export const homepage: HomeBlock[] = [
  {
    id: "home-campaign",
    kind: "hero",
    data: initialBanner,
  },
  {
    id: "home-featured",
    kind: "featured",
    data: {
      heading: "Explore the range",
      slugs: ["oat-and-cocoa", "pear-and-ginger", "toasted-seed-blend"],
    },
  },
];
