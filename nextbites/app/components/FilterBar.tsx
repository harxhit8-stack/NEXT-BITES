"use client";

import type { RecipeDifficulty } from "../data/recipes";

export type RecipeSort = "quickest" | "alphabetical" | "popular";

type FilterBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  selectedCategory: string;
  categories: string[];
  onCategoryChange: (category: string) => void;
  selectedDifficulty: RecipeDifficulty | "All";
  onDifficultyChange: (difficulty: RecipeDifficulty | "All") => void;
  maxMinutes: number | null;
  onMaxMinutesChange: (minutes: number | null) => void;
  sort: RecipeSort;
  onSortChange: (sort: RecipeSort) => void;
  hasActiveFilters: boolean;
  onClear: () => void;
};

const difficulties: Array<RecipeDifficulty | "All"> = [
  "All",
  "Easy",
  "Medium",
  "Hard",
];

export default function FilterBar({
  query,
  onQueryChange,
  selectedCategory,
  categories,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  maxMinutes,
  onMaxMinutesChange,
  sort,
  onSortChange,
  hasActiveFilters,
  onClear,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Find a recipe">
      <div className="recipe-search">
        <label className="recipe-search__label" htmlFor="recipe-search">
          Search recipes
        </label>
        <input
          className="recipe-search__input"
          id="recipe-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Try a title or ingredient"
        />
      </div>

      <fieldset className="filter-group">
        <legend>Category or cuisine</legend>
        <div className="filter-pills">
          {["All", ...categories].map((category) => (
            <button
              className={`filter-pill${selectedCategory === category ? " filter-pill--active" : ""}`}
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="filter-group">
        <legend>Difficulty</legend>
        <div className="filter-pills">
          {difficulties.map((difficulty) => (
            <button
              className={`filter-pill${selectedDifficulty === difficulty ? " filter-pill--active" : ""}`}
              key={difficulty}
              type="button"
              aria-pressed={selectedDifficulty === difficulty}
              onClick={() => onDifficultyChange(difficulty)}
            >
              {difficulty}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="filter-group">
        <legend>Max prep time</legend>
        <div className="filter-pills">
          {[
            { label: "Any time", minutes: null },
            { label: "≤ 20 min", minutes: 20 },
            { label: "≤ 30 min", minutes: 30 },
            { label: "≤ 45 min", minutes: 45 },
          ].map(({ label, minutes }) => (
            <button
              className={`filter-pill${maxMinutes === minutes ? " filter-pill--active" : ""}`}
              key={label}
              type="button"
              aria-pressed={maxMinutes === minutes}
              onClick={() => onMaxMinutesChange(minutes)}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="filter-controls">
        <label className="filter-select">
          Sort by
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as RecipeSort)}
          >
            <option value="quickest">Quickest first</option>
            <option value="alphabetical">A–Z</option>
            <option value="popular">Most popular</option>
          </select>
        </label>
        <button
          className="clear-filters"
          type="button"
          onClick={onClear}
          disabled={!hasActiveFilters}
        >
          Clear filters
        </button>
      </div>
    </section>
  );
}
