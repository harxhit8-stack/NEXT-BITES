"use client";

import { useFavorites } from "./FavoritesContext";

type FavoriteButtonProps = {
  recipeId: string;
  recipeTitle: string;
};

export default function FavoriteButton({
  recipeId,
  recipeTitle,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(recipeId);

  return (
    <button
      className={`favorite-button${saved ? " favorite-button--saved" : ""}`}
      type="button"
      aria-label={
        saved
          ? `Remove ${recipeTitle} from saved recipes`
          : `Save ${recipeTitle}`
      }
      aria-pressed={saved}
      onClick={() => toggleFavorite(recipeId)}
    >
      <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
    </button>
  );
}
