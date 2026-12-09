"use client";

import Link from "next/link";
import { useFavorites } from "./FavoritesContext";

export default function Navbar() {
  const { favoriteIds, savedOnly, setSavedOnly } = useFavorites();

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <Link className="site-brand" href="/">
        NextBites
      </Link>
      <div className="site-nav__actions">
        <Link className="site-nav__link" href="/">
          Recipes
        </Link>
        <button
          className={`saved-toggle${savedOnly ? " saved-toggle--active" : ""}`}
          type="button"
          aria-pressed={savedOnly}
          onClick={() => setSavedOnly(!savedOnly)}
        >
          Saved only
          <span className="saved-toggle__count" aria-label={`${favoriteIds.length} saved recipes`}>
            {favoriteIds.length}
          </span>
        </button>
      </div>
    </nav>
  );
}
