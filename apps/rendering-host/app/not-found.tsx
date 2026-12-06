import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container section">
      <h1>Page not found</h1>
      <p><Link href="/products">Browse the product catalogue</Link></p>
    </section>
  );
}
