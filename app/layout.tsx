import type { ReactNode } from "react";
import "./globals.css";

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="site-nav" aria-label="Main navigation">
            <a className="site-brand" href="/">
              NextBites
            </a>
            <a className="site-nav__link" href="/">
              Recipes
            </a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
