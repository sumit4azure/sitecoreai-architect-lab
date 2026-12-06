import Link from "next/link";
import { PageIntro } from "../components/commercial";
import { imagery } from "../content/imagery";

export default function NotFound() {
  return (
    <section className="container section">
      <PageIntro title="Page not found" image={imagery.hero}>
        <p><Link href="/products">Browse the product catalogue</Link></p>
      </PageIntro>
    </section>
  );
}
