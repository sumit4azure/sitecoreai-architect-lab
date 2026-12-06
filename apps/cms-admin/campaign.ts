import { initialBanner, type Banner } from "../../packages/shared-types/banner.ts";

const brandGuide = [
  { id: "voice", tag: /tone|voice|warm|simple|everyday/i, text: "Use warm, plain language and describe familiar ingredients." },
  { id: "catalogue", tag: /product|catalogue|pantry|blend|drink/i, text: "Link the campaign CTA to the product catalogue." },
  { id: "claims", tag: /health|claim|nutrition|wellness/i, text: "Avoid medical claims, clinical claims, and certification claims." },
];

const claims = /\b(cure[sd]?|treats?|prevents?|clinically proven|certified|guaranteed results)\b/i;

type Proposal = {
  banner: Banner;
  sources: string[];
  checks: { label: string; passed: boolean }[];
};

export function generateProposal(brief: string): Proposal {
  const theme = brief.trim().replace(/\s+/g, " ").slice(0, 72).replace(/[.!?]+$/, "");
  if (!theme) throw new Error("Enter a campaign brief.");
  const banner: Banner = {
    heading: theme,
    body: "Explore Alderwell drink mixes and pantry blends made with familiar ingredients.",
    cta: { label: "Browse the range", href: "/products" },
    seoTitle: theme.slice(0, 60),
    seoDescription: "Browse Alderwell’s fictional range of drink mixes and pantry blends.",
  };
  const related = brandGuide.filter((entry) => entry.tag.test(brief) || entry.id === "claims");
  return {
    banner,
    sources: related.map((entry) => entry.text),
    checks: [
      { label: "No flagged medical, clinical, or certification claims", passed: !claims.test(brief) },
      { label: "CTA points to the product catalogue", passed: banner.cta.href === "/products" },
    ],
  };
}

export function createCampaignStore(seed: Banner = initialBanner) {
  let proposal: Proposal | undefined;
  let draft: Banner | undefined;
  let published = structuredClone(seed);
  let version = 1;
  let revision = 0;
  let eventId = 0;
  const activity: { id: number; at: string; message: string }[] = [];

  function record(message: string) {
    activity.unshift({ id: ++eventId, at: new Date().toISOString(), message });
    if (activity.length > 20) activity.pop();
  }

  return {
    read() {
      return structuredClone({ proposal, draft, published, version, revision, activity });
    },
    readPublished() {
      return { ...structuredClone(published), version };
    },
    generate(brief: string) {
      proposal = generateProposal(brief);
      draft = undefined;
      revision += 1;
      record("Mock AI generated a proposal and ran brand checks.");
    },
    approve(expectedRevision: number) {
      if (revision !== expectedRevision || !proposal || draft || proposal.checks.some((check) => !check.passed)) {
        throw new Error("Generate a current proposal that passes brand checks before approving.");
      }
      draft = structuredClone(proposal.banner);
      record("Human approved the proposal and saved a draft.");
    },
    publish(expectedRevision: number) {
      if (revision !== expectedRevision || !draft) throw new Error("Approve the current draft before publishing.");
      published = draft;
      draft = undefined;
      proposal = undefined;
      version += 1;
      record(`Published banner version ${version}.`);
    },
    record,
  };
}

const runtime = globalThis as typeof globalThis & { alderwellCampaign?: ReturnType<typeof createCampaignStore> };
export const campaign = (runtime.alderwellCampaign ??= createCampaignStore());
