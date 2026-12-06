import { cache } from "react";
import { exampleQuery, executeDeliveryQuery } from "@architect-lab/experience-edge";
import type { Banner } from "@architect-lab/shared-types";
import { HomeSection } from "../components/commercial";
import { homepage } from "../content/homepage";

const loadBanner = cache(async () => {
  const result = await executeDeliveryQuery(exampleQuery, "Homepage");
  if (result.errors || !result.data?.banner) throw new Error("Published banner delivery failed.");
  return result.data.banner as Banner;
});

export async function generateMetadata() {
  const banner = await loadBanner();
  return { title: { absolute: banner.seoTitle }, description: banner.seoDescription };
}

export default async function HomePage() {
  const banner = await loadBanner();
  return homepage.map((block) => (
    <HomeSection key={block.id} block={block.kind === "hero" ? { ...block, data: banner } : block} />
  ));
}
