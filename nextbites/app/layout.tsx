import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites — Quick & Tasty Recipe Catalog",
  description:
    "Browse, search, and cook quick everyday recipes with step-by-step instructions on NextBites.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="site-nav" aria-label="Main navigation">
            <Link className="site-brand" href="/">
              NextBites
            </Link>
            <Link className="site-nav__link" href="/">
              Recipes
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
