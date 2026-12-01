import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "./components/Navbar";
import { FavoritesProvider } from "./components/FavoritesContext";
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
        <FavoritesProvider>
          <header className="site-header">
            <Navbar />
          </header>
          {children}
        </FavoritesProvider>
      </body>
    </html>
  );
}
