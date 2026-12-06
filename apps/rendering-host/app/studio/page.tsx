import { campaign } from "@architect-lab/cms-admin";
import { connection } from "next/server";
import { BannerHero, PageIntro } from "../../components/commercial";
import { imagery } from "../../content/imagery";
import { approve, generate, publish } from "./actions";

const notices = new Map([
  ["invalid-brief", "Enter a campaign brief of up to 400 characters."],
  ["approval-failed", "Generate a current proposal that passes brand checks before approving."],
  ["publish-failed", "Approve the current draft before publishing."],
]);

export default async function StudioPage({ searchParams }: {
  searchParams: Promise<{ notice?: string }>;
}) {
  await connection();
  const { proposal, draft, version, revision } = campaign.read();
  const notice = notices.get((await searchParams).notice ?? "");

  return (
    <section className="container section">
      <PageIntro title="Content Studio" image={imagery.studio}>
        <p>Edit the homepage campaign banner. Published version {version}.</p>
      </PageIntro>
      {notice && <p role="alert">{notice}</p>}
      <form className="tool-form" action={generate}>
        <label htmlFor="brief">Campaign brief</label>
        <textarea id="brief" name="brief" required maxLength={400} placeholder="Pantry favourites for everyday meals" />
        <button className="button" type="submit">Generate with mock AI</button>
      </form>
      {proposal && (
        <section className="tool-panel">
          <h2>{draft ? "Approved draft preview" : "Generated proposal"}</h2>
          <BannerHero banner={draft ?? proposal.banner} headingLevel="h3" />
          <dl>
            <dt>CTA</dt><dd>{proposal.banner.cta.label} ({proposal.banner.cta.href})</dd>
            <dt>SEO title</dt><dd>{proposal.banner.seoTitle}</dd>
            <dt>SEO description</dt><dd>{proposal.banner.seoDescription}</dd>
          </dl>
          <h3>Retrieved brand guidance</h3>
          <ul>{proposal.sources.map((source) => <li key={source}>{source}</li>)}</ul>
          <h3>Compliance checks</h3>
          <ul>{proposal.checks.map((check) => <li key={check.label}>{check.passed ? "Passed" : "Failed"} · {check.label}</li>)}</ul>
          {draft ? (
            <form action={publish}>
              <input name="revision" type="hidden" value={revision} />
              <button className="button" type="submit">Publish draft</button>
            </form>
          ) : (
            <form action={approve}>
              <input name="revision" type="hidden" value={revision} />
              <button className="button" type="submit" disabled={proposal.checks.some((check) => !check.passed)}>
                Approve and save draft
              </button>
            </form>
          )}
        </section>
      )}
    </section>
  );
}
