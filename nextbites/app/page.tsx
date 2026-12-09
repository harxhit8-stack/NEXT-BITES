import type { Metadata } from "next";
import Link from "next/link";
import { recipes } from "./data/recipes";

export const metadata: Metadata = {
  title: "NextBites — Recipe Collection",
  description: "Browse simple recipes for everyday cooking.",
};

export default function HomePage() {
  return (
    <main className="home-page">
      <header>
        <p className="home-page__eyebrow">NEXTBITES</p>
        <h1 className="home-page__title">Recipes for every appetite</h1>
        <p className="home-page__intro">
          Discover {recipes.length} simple recipes for quick, comforting meals.
        </p>
      </header>

      <section className="recipe-grid" aria-label="Recipe collection">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            href={`/recipe/${recipe.id}`}
            className="recipe-card"
          >
            <div className="recipe-card__meta">
              <span className="recipe-card__cuisine">{recipe.cuisine}</span>
              <span>{recipe.minutes} min</span>
            </div>
            <h2 className="recipe-card__title">{recipe.title}</h2>
            <p className="recipe-card__description">{recipe.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
