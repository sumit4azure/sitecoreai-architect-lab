import assert from "node:assert/strict";
import test from "node:test";
import { campaign } from "../apps/cms-admin/campaign.ts";
import { exampleQuery, executeDeliveryQuery } from "../apps/experience-edge/delivery.ts";

test("GraphQL exposes the new banner only after approval and publishing", async () => {
  const initial = await executeDeliveryQuery(exampleQuery, "HTTP API");
  assert.equal(initial.errors, undefined);
  assert.ok(initial.data?.banner);

  campaign.generate("Pantry favourites for everyday meals");
  const { revision, version } = campaign.read();
  campaign.approve(revision);

  const beforePublish = await executeDeliveryQuery(exampleQuery, "HTTP API");
  assert.deepEqual(beforePublish, initial);

  campaign.publish(revision);
  const afterPublish = await executeDeliveryQuery(exampleQuery, "Homepage");
  assert.equal(afterPublish.errors, undefined);
  assert.equal((afterPublish.data?.banner as { heading: string }).heading, "Pantry favourites for everyday meals");
  assert.equal((afterPublish.data?.banner as { version: number }).version, version + 1);
  assert.equal(campaign.read().activity[0]?.message, `Homepage render loaded banner version ${version + 1} via GraphQL.`);
});

test("the public GraphQL schema rejects draft fields", async () => {
  const result = await executeDeliveryQuery("{ draft { heading } }", "Lab");
  assert.equal(result.data, undefined);
  assert.match(result.errors?.[0]?.message ?? "", /Cannot query field "draft"/);
});

test("business visitors receive an Edge variant without altering the published snapshot", async () => {
  const result = await executeDeliveryQuery("{ banner(audience: BUSINESS) { version cta { label } } }", "HTTP API");
  assert.equal(result.errors, undefined);
  const variant = result.data?.banner as { version: number; cta: { label: string } };
  assert.equal(variant.version, campaign.read().version);
  assert.equal(variant.cta.label, "Review product specifications");
  assert.notEqual(campaign.read().published.cta.label, variant.cta.label);
});
