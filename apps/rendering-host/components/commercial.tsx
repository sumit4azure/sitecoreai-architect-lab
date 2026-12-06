import Link from "next/link";
import type { Banner } from "@architect-lab/shared-types";
import { categories, findProduct, type Product } from "../content/catalogue";
import type { HomeBlock } from "../content/homepage";

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.slug} className="product-card">
          <p className="category">{categories[product.category]}</p>
          <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
          <p>{product.summary}</p>
          <p className="product-format">{product.packageSize}</p>
        </li>
      ))}
    </ul>
  );
}

export function BannerHero({ banner, headingLevel = "h1" }: { banner: Banner; headingLevel?: "h1" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="hero">
      <div className="container hero-content">
        <Heading>{banner.heading}</Heading>
        <p>{banner.body}</p>
        <Link className="button button-light" href={banner.cta.href}>{banner.cta.label}</Link>
      </div>
    </div>
  );
}

export function HomeSection({ block }: { block: HomeBlock }) {
  switch (block.kind) {
    case "hero":
      return <BannerHero banner={block.data} />;
    case "featured": {
      const featured = block.data.slugs.map(findProduct).filter((product) => product !== undefined);
      return (
        <section className="container section">
          <h2>{block.data.heading}</h2>
          <ProductGrid products={featured} />
        </section>
      );
    }
  }
}
