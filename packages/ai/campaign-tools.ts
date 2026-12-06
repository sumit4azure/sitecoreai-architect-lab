import type { Banner } from "../shared-types/banner.ts";

export function draftCampaignCopy(brief: string): Pick<Banner, "heading" | "body" | "cta"> {
  const heading = brief.trim().replace(/\s+/g, " ").slice(0, 72).replace(/[.!?]+$/, "");
  if (!heading) throw new Error("Enter a campaign brief.");
  const isPantry = /\b(pantry|seed|meals)\b/i.test(brief);
  return {
    heading,
    body: isPantry
      ? "Discover toasted blends to finish grain bowls, soups, and roasted vegetables."
      : "Explore Alderwell drink mixes and pantry blends made with familiar ingredients.",
    cta: { label: "Browse the range", href: "/products" },
  };
}

export function draftSearchMetadata(copy: Pick<Banner, "heading" | "body">): Pick<Banner, "seoTitle" | "seoDescription"> {
  return { seoTitle: copy.heading.slice(0, 60), seoDescription: copy.body.slice(0, 155) };
}

export function reviewBrand(brief: string, banner: Banner) {
  const claims = /\b(cure[sd]?|treats?|prevents?|clinically proven|certified|guaranteed results)\b/i;
  return [
    { label: "No flagged medical, clinical, or certification claims", passed: !claims.test(brief) },
    { label: "CTA points to the product catalogue", passed: banner.cta.href === "/products" },
  ];
}
