import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "../content/homepage";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: brand.name, template: `%s | ${brand.name}` },
  description: brand.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="wordmark" href="/">{brand.name}</Link>
            <nav aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/products">Products</Link>
              <Link href="/studio">Studio</Link>
              <Link href="/lab">Lab</Link>
              <Link href="/learn">Learn</Link>
            </nav>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <Link className="wordmark" href="/">{brand.name}</Link>
            <p>Fictional brand and products for an independent Sitecore-inspired architecture demo.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
