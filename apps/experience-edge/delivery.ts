import { buildSchema, graphql } from "graphql";
import { readEdgeBanner, recordActivity } from "../../packages/shared-utils/database.ts";

const schema = buildSchema(`
  enum Audience { GENERAL HOME_COOK BUSINESS }
  type Query { banner(audience: Audience = GENERAL): Banner! }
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
  const published = readEdgeBanner();
  const result = await graphql({
    schema,
    source,
    rootValue: {
      banner({ audience }: { audience: "GENERAL" | "HOME_COOK" | "BUSINESS" }) {
        if (audience === "HOME_COOK") return {
          ...published,
          body: "Explore pantry blends for grain bowls, soups, and everyday meals.",
          cta: { label: "Shop pantry blends", href: "/products?category=pantry-blends" },
        };
        if (audience === "BUSINESS") return {
          ...published,
          body: "Review our product formats, pack sizes, and ingredient lists for your business catalogue.",
          cta: { label: "Review product specifications", href: "/products" },
        };
        return published;
      },
    },
  });
  if (result.errors) {
    recordActivity(`${caller}: GraphQL query failed.`);
  } else if (caller === "Homepage") {
    recordActivity(`Homepage render loaded banner version ${published.version} via GraphQL.`);
  } else {
    recordActivity(`${caller}: GraphQL query completed against published version ${published.version}.`);
  }
  return result;
}
