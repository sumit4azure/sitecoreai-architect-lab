import { buildSchema, graphql } from "graphql";
import { campaign } from "../cms-admin/campaign.ts";

const schema = buildSchema(`
  type Query { banner: Banner! }
  type Banner {
    version: Int!
    heading: String!
    body: String!
    cta: CTA!
    seoTitle: String!
    seoDescription: String!
  }
  type CTA { label: String!, href: String! }
`);

export const exampleQuery = `{
  banner {
    version
    heading
    body
    cta { label href }
    seoTitle
    seoDescription
  }
}`;

export async function executeDeliveryQuery(source: string, caller: "Homepage" | "Lab" | "HTTP API") {
  const published = campaign.readPublished();
  const result = await graphql({
    schema,
    source,
    rootValue: { banner: published },
  });
  if (result.errors) {
    campaign.record(`${caller}: GraphQL query failed.`);
  } else if (caller === "Homepage") {
    campaign.record(`Homepage render loaded banner version ${published.version} via GraphQL.`);
  } else {
    campaign.record(`${caller}: GraphQL query completed against published version ${published.version}.`);
  }
  return result;
}
