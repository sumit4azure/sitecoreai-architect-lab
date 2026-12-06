import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, ProductGrid } from "../../components/commercial";
import { categories, filterProducts } from "../../content/catalogue";
import { imagery } from "../../content/imagery";

export const metadata: Metadata = {
  title: "Product catalogue",
  description: "Browse and filter the Alderwell range of drink mixes and pantry blends.",
};

type CatalogueProps = {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
};

export default async function CataloguePage({ searchParams }: CatalogueProps) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const category = typeof params.category === "string" && Object.hasOwn(categories, params.category)
    ? params.category
    : "";
  const results = filterProducts(query, category);

  return (
    <section className="container section">
      <PageIntro title="Product catalogue" image={imagery.hero}>
        <p>Browse drink mixes and pantry blends by ingredient or category.</p>
      </PageIntro>
      <form className="filters" action="/products" method="get" role="search" aria-label="Product catalogue">
        <label>Search products <input name="q" type="search" defaultValue={query} /></label>
        <label>Category
          <select name="category" defaultValue={category}>
            <option value="">All categories</option>
            {Object.entries(categories).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <button className="button" type="submit">Apply filters</button>
      </form>
      <h2>{results.length} {results.length === 1 ? "product" : "products"}</h2>
      {results.length > 0
        ? <ProductGrid products={results} />
        : <p>No products match these filters. <Link href="/products">Clear filters</Link>.</p>}
    </section>
  );
}
