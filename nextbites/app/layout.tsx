import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Simple Recipes for Every Day",
  description:
    "Discover approachable recipes from around the world, with ingredients and steps for every dish.",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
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
