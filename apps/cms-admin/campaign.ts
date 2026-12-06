import { DatabaseSync } from "node:sqlite";
import { initialBanner, type Banner } from "../../packages/shared-types/banner.ts";
import { getDatabase, initializeDatabase, readEdgeBanner, recordActivity } from "../../packages/shared-utils/database.ts";
import { draftCampaignCopy, draftSearchMetadata, reviewBrand } from "../../packages/ai/campaign-tools.ts";

const brandGuide = [
  { id: "voice", tag: /tone|voice|warm|simple|everyday/i, text: "Use warm, plain language and describe familiar ingredients." },
  { id: "catalogue", tag: /product|catalogue|pantry|blend|drink/i, text: "Link the campaign CTA to the product catalogue." },
  { id: "claims", tag: /health|claim|nutrition|wellness/i, text: "Avoid medical claims, clinical claims, and certification claims." },
];

type Proposal = {
  banner: Banner;
  sources: string[];
  checks: { label: string; passed: boolean }[];
};

export function generateProposal(brief: string): Proposal {
  const copy = draftCampaignCopy(brief);
  const banner = { ...copy, ...draftSearchMetadata(copy) };
  const related = brandGuide.filter((entry) => entry.tag.test(brief) || entry.id === "claims");
  return {
    banner,
    sources: related.map((entry) => entry.text),
    checks: reviewBrand(brief, banner),
  };
}

export function createCampaignStore(
  seed: Banner = initialBanner,
  db = initializeDatabase(new DatabaseSync(":memory:"), seed),
) {
  function readContent() {
    const row = db.prepare("SELECT revision, proposal, draft FROM cms_banner WHERE id = 1").get() as {
      revision: number; proposal: string | null; draft: string | null;
    };
    return {
      revision: row.revision,
      proposal: row.proposal ? JSON.parse(row.proposal) as Proposal : undefined,
      draft: row.draft ? JSON.parse(row.draft) as Banner : undefined,
    };
  }
  function transaction(work: () => void) {
    db.exec("BEGIN IMMEDIATE");
    try {
      work();
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  const record = (message: string) => recordActivity(message, db);
  return {
    read() {
      const { version, ...published } = readEdgeBanner(db);
      const activity = db.prepare("SELECT id, at, message FROM activity ORDER BY id DESC LIMIT 20").all() as
        { id: number; at: string; message: string }[];
      return { ...readContent(), published, version, activity };
    },
    generate(brief: string) {
      const proposal = generateProposal(brief);
      transaction(() => {
        db.prepare("UPDATE cms_banner SET revision = revision + 1, proposal = ?, draft = NULL WHERE id = 1")
          .run(JSON.stringify(proposal));
        record("Mock AI tools completed campaign copy, SEO metadata, and brand review.");
      });
    },
    approve(expectedRevision: number) {
      transaction(() => {
        const { revision, proposal, draft } = readContent();
        if (revision !== expectedRevision || !proposal || draft || proposal.checks.some((check) => !check.passed)) {
          throw new Error("Generate a current proposal that passes brand checks before approving.");
        }
        db.prepare("UPDATE cms_banner SET draft = ? WHERE id = 1").run(JSON.stringify(proposal.banner));
        record("Human approved the proposal and saved a draft.");
      });
    },
    publish(expectedRevision: number) {
      transaction(() => {
        const { revision, draft } = readContent();
        if (revision !== expectedRevision || !draft) throw new Error("Approve the current draft before publishing.");
        db.prepare("UPDATE edge_banner SET content = ?, version = version + 1 WHERE id = 1").run(JSON.stringify(draft));
        db.exec("UPDATE cms_banner SET proposal = NULL, draft = NULL WHERE id = 1");
        record(`Published banner version ${readEdgeBanner(db).version} to the Edge snapshot.`);
      });
    },
    record,
  };
}

export const campaign = createCampaignStore(initialBanner, getDatabase());
