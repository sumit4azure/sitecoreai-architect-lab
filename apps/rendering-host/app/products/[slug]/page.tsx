import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "../../../components/commercial";
import { categories, findProduct, products } from "../../../content/catalogue";

type ProductPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug);

  return (
    <article className="container section">
      <nav aria-label="Breadcrumb"><Link href="/products">Product catalogue</Link></nav>
      <header className="page-intro product-intro">
        <div>
          <p className="category">{categories[product.category]}</p>
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="editorial-image product-detail-image">
          <Image src={product.image.src} alt={product.image.alt} fill sizes="(max-width: 680px) 94vw, 45vw" preload />
        </div>
      </header>
      <dl className="product-specs">
        <div><dt>Format</dt><dd>{product.format}</dd></div>
        <div><dt>Package</dt><dd>{product.packageSize}</dd></div>
        <div><dt>Ingredients</dt><dd>{product.ingredients}</dd></div>
      </dl>
      {related.length > 0 && (
        <section className="related">
          <h2>Related products</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </article>
  );
}
