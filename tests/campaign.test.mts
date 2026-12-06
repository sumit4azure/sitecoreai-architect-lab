import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { createCampaignStore } from "../apps/cms-admin/campaign.ts";
import { initializeDatabase, readEdgeBanner } from "../packages/shared-utils/database.ts";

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

test("CMS drafts and Edge snapshots remain distinct after reopening SQLite", () => {
  const dir = mkdtempSync(join(tmpdir(), "alderwell-test-"));
  const file = join(dir, "content.sqlite");
  let db = initializeDatabase(new DatabaseSync(file));
  try {
    const store = createCampaignStore(undefined, db);
    store.generate("Weekend pantry blends");
    const { revision } = store.read();
    store.approve(revision);
    db.close();
    db = initializeDatabase(new DatabaseSync(file));
    const reopened = createCampaignStore(undefined, db);
    assert.equal(reopened.read().draft?.heading, "Weekend pantry blends");
    assert.equal(readEdgeBanner(db).version, 1);
    reopened.publish(revision);
    assert.equal(readEdgeBanner(db).heading, "Weekend pantry blends");
    assert.equal(readEdgeBanner(db).version, 2);
  } finally {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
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
