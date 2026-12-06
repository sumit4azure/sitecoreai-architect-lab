import Link from "next/link";
import { PageIntro } from "../../components/commercial";
import { imagery } from "../../content/imagery";

export default function LearnPage() {
  return (
    <article className="container section">
      <PageIntro title="Architecture walkthrough" image={imagery.learn} />
      <h2>Run the demo</h2>
      <ol>
        <li>Open the <Link href="/">homepage</Link> and note the visible banner.</li>
        <li>In <Link href="/studio">Studio</Link>, generate and approve a campaign. Reopen the homepage and confirm it still shows the published banner.</li>
        <li>Publish the draft. Confirm the homepage displays the new copy and run the example query in the <Link href="/lab">delivery lab</Link>.</li>
      </ol>
      <h2>Trace it in source</h2>
      <p><code>packages/ai/campaign-tools.ts</code> separates copy, SEO, and brand review. The CMS stores its draft in SQLite. Publishing writes a versioned Edge snapshot in one transaction. <code>apps/experience-edge/delivery.ts</code> queries only that snapshot. Change the visitor profile to watch React request a GraphQL variant and bind its CTA.</p>
      <h2>Practice troubleshooting</h2>
      <ol>
        <li>Generate a campaign called <strong>Clinically proven pantry blends</strong>. Check which rule fails and why approval is unavailable.</li>
        <li>Generate <strong>Pantry favourites for everyday meals</strong> and approve it. Run the lab query before publishing. Explain why the homepage and GraphQL still show the previous version.</li>
        <li>Publish and compare the GraphQL version with the homepage render event. If GraphQL has the new version and the page still shows the old banner, check whether the publish action revalidated the homepage route.</li>
      </ol>
      <h2>Interview questions</h2>
      <div className="tool-panel">
        <details>
          <summary>How does the homepage model relate to Sitecore SXA?</summary>
          <p>The layout lists blocks with a kind and structured fields. The kind selects the rendering component, and the fields play the role of rendering data sources. The hero renderer is reused in the studio preview.</p>
        </details>
        <details>
          <summary>Where is the draft boundary enforced?</summary>
          <p>The CMS keeps proposals and approved drafts in its content table. Publishing writes to a separate Edge table. Draft previews come from Studio, and the public GraphQL resolver reads the Edge table.</p>
        </details>
        <details>
          <summary>What would change with more than one server instance?</summary>
          <p>Move the local SQLite data to a shared database and split publishing from delivery if independent scaling is needed. Ensure each rendering instance reads the same published version and invalidates the relevant cached route.</p>
        </details>
      </div>
      <h2>Two-minute interview pitch</h2>
      <ol>
        <li><strong>0:00–0:25.</strong> Open the homepage. Explain how the hero component maps to a structured content data source.</li>
        <li><strong>0:25–1:10.</strong> Generate and approve a campaign in Studio. Show the draft preview and the older public banner. Explain the published-only delivery boundary.</li>
        <li><strong>1:10–2:00.</strong> Publish, show the updated homepage, and trace the version and revalidation in the Lab. Close with how shared storage and coordinated invalidation would support multiple instances.</li>
      </ol>
    </article>
  );
}
