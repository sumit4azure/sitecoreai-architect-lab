import { campaign } from "@architect-lab/cms-admin";
import { exampleQuery, executeDeliveryQuery } from "@architect-lab/experience-edge";

export default async function LabPage({ searchParams }: {
  searchParams: Promise<{ query?: string | string[] }>;
}) {
  const { query } = await searchParams;
  const source = typeof query === "string" ? query : "";
  const result = source.trim() && source.length <= 1500 ? await executeDeliveryQuery(source, "Lab") : undefined;
  const { activity, version } = campaign.read();

  return (
    <section className="container section">
      <h1>Experience Edge Lab</h1>
      <form className="tool-form" method="get" action="/lab">
        <label htmlFor="query">GraphQL query</label>
        <textarea id="query" name="query" rows={10} required maxLength={1500} defaultValue={source || exampleQuery} />
        <button className="button" type="submit">Run query</button>
      </form>
      {result && <pre className="tool-panel">{JSON.stringify(result, null, 2)}</pre>}
      <h2>Recent activity</h2>
      <p>Published banner version {version}. A homepage render entry means the page queried delivery. A cached response may create no entry.</p>
      {activity.length > 0
        ? <ol className="activity-list">{activity.map((event) => (
            <li key={event.id}><time dateTime={event.at}>{event.at.slice(11, 19)} UTC</time> {event.message}</li>
          ))}</ol>
        : <p>Run a query or publish a banner to see activity here.</p>}
    </section>
  );
}
