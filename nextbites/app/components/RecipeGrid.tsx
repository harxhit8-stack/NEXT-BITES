"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../data/recipes";

type RecipeGridProps = {
  recipes: Recipe[];
};

export default function RecipeGrid({ recipes }: RecipeGridProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredRecipes = recipes.filter(
    (recipe) =>
      recipe.title.toLowerCase().includes(normalizedQuery) ||
      recipe.cuisine.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <div className="recipe-search">
        <label className="recipe-search__label" htmlFor="recipe-search">
          Search recipes
        </label>
        <input
          className="recipe-search__input"
          id="recipe-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try a title or cuisine"
        />
      </div>
      {filteredRecipes.length > 0 ? (
        <section className="recipe-grid" aria-label="Recipes">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>
      ) : (
        <p className="recipe-empty-state" role="status">
          No recipes match &quot;{query}&quot;. Try another title or cuisine.
        </p>
      )}
    </>
  );
}
