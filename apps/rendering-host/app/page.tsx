import { cache } from "react";
import { exampleQuery, executeDeliveryQuery } from "@architect-lab/experience-edge";
import type { Banner } from "@architect-lab/shared-types";
import { HomeSection } from "../components/commercial";
import { AudienceBanner } from "../components/audience-banner";
import { homepage } from "../content/homepage";

const loadBanner = cache(async () => {
  const result = await executeDeliveryQuery(exampleQuery, "Homepage");
  if (result.errors || !result.data?.banner) throw new Error("Published banner delivery failed.");
  const banner = result.data.banner as Banner & { version: number };
  return { ...banner, cta: { ...banner.cta } };
});

export async function generateMetadata() {
  const banner = await loadBanner();
  return { title: { absolute: banner.seoTitle }, description: banner.seoDescription };
}

export default async function HomePage() {
  const banner = await loadBanner();
  return homepage.map((block) => (
    block.kind === "hero"
      ? <AudienceBanner key={`${block.id}-${banner.version}`} banner={banner} />
      : <HomeSection key={block.id} block={block} />
  ));
}
