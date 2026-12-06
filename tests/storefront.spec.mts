import { expect, test } from "@playwright/test";

test("publishing a campaign updates GraphQL and the cached homepage", async ({ page, request }) => {
  const heading = "A fresh look at pantry blends";
  const query = "{ banner { heading version } }";

  await page.goto("/");
  const previousHeading = await page.getByRole("heading", { level: 1 }).innerText();
  expect(previousHeading).not.toBe(heading);

  await page.getByRole("link", { name: "Studio" }).click();
  await page.getByLabel("Campaign brief").fill(heading);
  await page.getByRole("button", { name: "Generate with mock AI" }).click();
  await expect(page.getByRole("heading", { name: "Generated proposal" })).toBeVisible();
  await page.getByRole("button", { name: "Approve and save draft" }).click();
  await expect(page.getByRole("heading", { name: "Approved draft preview" })).toBeVisible();

  const before = await request.post("/api/graphql", { data: { query } });
  await expect(before).toBeOK();
  const beforeBanner = (await before.json()).data.banner;
  expect(beforeBanner.heading).toBe(previousHeading);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(previousHeading);

  await page.getByRole("link", { name: "Studio" }).click();
  await page.getByRole("button", { name: "Publish draft" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  await expect(page).toHaveTitle(heading);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  await page.getByLabel("Demo visitor profile").selectOption("BUSINESS");
  await expect(page.getByRole("link", { name: "Review product specifications" })).toBeVisible();
  const businessImage = page.getByRole("img", { name: "Rows of glass ingredient sample jars on a dark green workbench" });
  await expect.poll(() => businessImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.getByLabel("Demo visitor profile").selectOption("GENERAL");
  await expect(page.getByRole("link", { name: "Browse the range" })).toBeVisible();

  const after = await request.post("/api/graphql", { data: { query } });
  await expect(after).toBeOK();
  expect((await after.json()).data.banner).toEqual({ heading, version: beforeBanner.version + 1 });

  await page.getByRole("link", { name: "Lab" }).click();
  await page.getByRole("button", { name: "Run query" }).click();
  await expect(page.locator("pre")).toContainText(heading);
  await expect(page.getByText("Requested Next.js homepage revalidation.")).toBeVisible();
  await expect(page.getByText(`Homepage render loaded banner version ${beforeBanner.version + 1} via GraphQL.`)).toBeVisible();
});

test("the catalogue works at a narrow viewport and handles an unknown product", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/products");
  await page.getByLabel("Search products").fill("cocoa");
  await page.getByLabel("Category").selectOption("daily-nutrition");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("heading", { name: "1 product", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole("link", { name: "Oat & Cocoa" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Oat & Cocoa");
  const productImage = page.getByRole("img", { name: "Glass of oat and cocoa drink with oats and dark cocoa pieces" });
  await expect.poll(() => productImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("link", { name: "Pear & Ginger" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pear & Ginger");
  const response = await page.goto("/products/missing-product");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
