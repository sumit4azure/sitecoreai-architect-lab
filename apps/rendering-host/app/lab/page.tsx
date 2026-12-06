import { campaign } from "@architect-lab/cms-admin";
import { exampleQuery, executeDeliveryQuery } from "@architect-lab/experience-edge";
import { PageIntro } from "../../components/commercial";
import { imagery } from "../../content/imagery";

export default async function LabPage({ searchParams }: {
  searchParams: Promise<{ query?: string | string[] }>;
}) {
  const { query } = await searchParams;
  const source = typeof query === "string" ? query : "";
  const result = source.trim() && source.length <= 1500 ? await executeDeliveryQuery(source, "Lab") : undefined;
  const { activity, version, revision, draft, proposal } = campaign.read();

  return (
    <section className="container section">
      <PageIntro title="Experience Edge Lab" image={imagery.lab} />
      <dl className="product-specs">
        <div><dt>CMS content</dt><dd>{draft ? "Approved draft" : proposal ? "Proposal awaiting approval" : "No active draft"} · revision {revision}</dd></div>
        <div><dt>Experience Edge</dt><dd>Published snapshot · version {version}</dd></div>
        <div><dt>Delivery</dt><dd>GraphQL · React audience binding</dd></div>
      </dl>
      <form className="tool-form" method="get" action="/lab">
        <label htmlFor="query">GraphQL query</label>
        <textarea id="query" name="query" rows={10} required maxLength={1500} defaultValue={source || exampleQuery} />
        <button className="button" type="submit">Run query</button>
      </form>
      {result && <pre className="tool-panel">{JSON.stringify(result, null, 2)}</pre>}
      <h2>Recent activity</h2>
      <p>Edge snapshot version {version}. The publishing transaction copies the approved CMS draft to the Edge table. GraphQL reads that snapshot.</p>
      <p>Try <code>{'{ banner(audience: BUSINESS) { heading version body cta { label href } } }'}</code> to inspect the business variant.</p>
      {activity.length > 0
        ? <ol className="activity-list">{activity.map((event) => (
            <li key={event.id}><time dateTime={event.at}>{event.at.slice(11, 19)} UTC</time> {event.message}</li>
          ))}</ol>
        : <p>Run a query or publish a banner to see activity here.</p>}
    </section>
  );
}
