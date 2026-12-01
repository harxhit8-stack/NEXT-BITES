"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import FilterBar, { type RecipeSort } from "./FilterBar";
import SurpriseMeModal from "./SurpriseMeModal";
import { useFavorites } from "./FavoritesContext";
import type { Recipe, RecipeDifficulty } from "../data/recipes";

type RecipeGridProps = {
  recipes: Recipe[];
};

export default function RecipeGrid({ recipes }: RecipeGridProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<RecipeDifficulty | "All">("All");
  const [maxMinutes, setMaxMinutes] = useState<number | null>(null);
  const [sort, setSort] = useState<RecipeSort>("quickest");
  const { favoriteIds, savedOnly, setSavedOnly } = useFavorites();
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const categories = Array.from(
    new Set(recipes.flatMap((recipe) => [recipe.category, recipe.cuisine])),
  ).sort((first, second) => first.localeCompare(second));
  const filteredRecipes = recipes
    .filter((recipe) => {
      const matchesQuery =
        recipe.title.toLocaleLowerCase().includes(normalizedQuery) ||
        recipe.ingredients.some((ingredient) =>
          ingredient.name.toLocaleLowerCase().includes(normalizedQuery),
        );
      const matchesCategory =
        selectedCategory === "All" ||
        recipe.category === selectedCategory ||
        recipe.cuisine === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "All" ||
        recipe.difficulty === selectedDifficulty;
      const matchesTime = maxMinutes === null || recipe.minutes <= maxMinutes;
      const matchesSaved = !savedOnly || favoriteIds.includes(recipe.id);
      return (
        matchesQuery &&
        matchesCategory &&
        matchesDifficulty &&
        matchesTime &&
        matchesSaved
      );
    })
    .sort((first, second) => {
      if (sort === "alphabetical") return first.title.localeCompare(second.title);
      if (sort === "popular") return second.popularity - first.popularity;
      return first.minutes - second.minutes;
    });

  const hasActiveFilters =
    query !== "" ||
    selectedCategory !== "All" ||
    selectedDifficulty !== "All" ||
    maxMinutes !== null ||
    sort !== "quickest" ||
    savedOnly;

  function clearFilters() {
    setQuery("");
    setSelectedCategory("All");
    setSelectedDifficulty("All");
    setMaxMinutes(null);
    setSort("quickest");
    setSavedOnly(false);
  }

  return (
    <>
      <div className="recipe-tools">
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          selectedCategory={selectedCategory}
          categories={categories}
          onCategoryChange={setSelectedCategory}
          selectedDifficulty={selectedDifficulty}
          onDifficultyChange={setSelectedDifficulty}
          maxMinutes={maxMinutes}
          onMaxMinutesChange={setMaxMinutes}
          sort={sort}
          onSortChange={setSort}
          hasActiveFilters={hasActiveFilters}
          onClear={clearFilters}
        />
        <SurpriseMeModal matchingRecipes={filteredRecipes} />
      </div>
      {filteredRecipes.length > 0 ? (
        <section className="recipe-grid" aria-label="Recipes">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>
      ) : (
        <p className="recipe-empty-state" role="status">
          No recipes match these filters. Try broadening your search or clear
          filters to see every recipe.
        </p>
      )}
    </>
  );
}
