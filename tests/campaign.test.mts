import assert from "node:assert/strict";
import test from "node:test";
import { createCampaignStore } from "../apps/cms-admin/campaign.ts";

test("a generated and approved draft stays private until published", () => {
  const store = createCampaignStore();
  const before = store.read();
  store.generate("Pantry favourites for everyday meals");
  const { revision } = store.read();
  assert.throws(() => store.publish(revision));
  store.approve(revision);
  assert.equal(store.read().draft?.heading, "Pantry favourites for everyday meals");
  assert.deepEqual(store.read().published, before.published);
  store.publish(revision);
  assert.equal(store.read().published.heading, "Pantry favourites for everyday meals");
  assert.equal(store.read().version, before.version + 1);
  assert.equal(store.read().draft, undefined);
  assert.throws(() => store.publish(revision));
});

test("brand claims and stale approval forms cannot reach publication", () => {
  const store = createCampaignStore();
  store.generate("Clinically proven pantry blends");
  const blocked = store.read();
  assert.ok(blocked.proposal?.checks.some((check) => !check.passed));
  assert.throws(() => store.approve(blocked.revision));
  store.generate("Toasted pantry blends");
  assert.throws(() => store.approve(blocked.revision));
  assert.equal(store.read().version, 1);
});
