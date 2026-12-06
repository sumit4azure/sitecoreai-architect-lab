import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Banner } from "@architect-lab/shared-types";
import { categories, findProduct, type Product } from "../content/catalogue";
import type { HomeBlock } from "../content/homepage";
import { imagery, type EditorialImage } from "../content/imagery";

export function PageIntro({ title, image, children }: { title: string; image: EditorialImage; children?: ReactNode }) {
  return (
    <header className="page-intro">
      <div>
        <h1>{title}</h1>
        {children}
      </div>
      <div className="editorial-image page-intro-image">
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 680px) 94vw, 40vw" />
      </div>
    </header>
  );
}

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.slug} className="product-card">
          <Link href={`/products/${product.slug}`} className="product-link" aria-label={product.name}>
            <div className="editorial-image product-image">
              <Image src={product.image.src} alt="" fill sizes="(max-width: 560px) 94vw, (max-width: 900px) 46vw, 370px" />
            </div>
            <div className="product-card-copy">
              <p className="category">{categories[product.category]}</p>
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
              <p className="product-format">{product.packageSize}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BannerHero({ banner, headingLevel = "h1", image = imagery.hero }: {
  banner: Banner; headingLevel?: "h1" | "h3"; image?: EditorialImage;
}) {
  const Heading = headingLevel;
  return (
    <div className="hero">
      <div className="container hero-content">
        <div>
          <Heading>{banner.heading}</Heading>
          <p>{banner.body}</p>
          <Link className="button button-light" href={banner.cta.href}>{banner.cta.label}</Link>
        </div>
        <div className="editorial-image hero-image" key={image.src}>
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 680px) 94vw, 50vw" preload={headingLevel === "h1" && image.src === imagery.hero.src} />
        </div>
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
