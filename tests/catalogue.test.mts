import assert from "node:assert/strict";
import test from "node:test";
import { filterProducts, findProduct, products } from "../apps/rendering-host/content/catalogue.ts";
import { homepage } from "../apps/rendering-host/content/homepage.ts";

test("combines case-insensitive keyword matching with category filtering", () => {
  assert.deepEqual(filterProducts("  COCOA  oat ", "daily-nutrition").map((product) => product.slug), ["oat-and-cocoa"]);
  assert.deepEqual(filterProducts("oat", "pantry-blends"), []);
  assert.equal(filterProducts("", "").length, products.length);
});

test("featured product references resolve to unique catalogue slugs", () => {
  assert.equal(new Set(products.map((product) => product.slug)).size, products.length);
  for (const block of homepage) {
    if (block.kind === "featured") {
      for (const slug of block.data.slugs) {
        assert.ok(findProduct(slug), `Missing featured product: ${slug}`);
      }
    }
  }
});
