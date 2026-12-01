"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Recipe } from "../data/recipes";

type SurpriseMeModalProps = {
  matchingRecipes: Recipe[];
};

export default function SurpriseMeModal({
  matchingRecipes,
}: SurpriseMeModalProps) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    if (!recipe) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRecipe(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [recipe]);

  function chooseRecipe() {
    if (matchingRecipes.length === 0) return;
    const randomIndex = Math.floor(Math.random() * matchingRecipes.length);
    setRecipe(matchingRecipes[randomIndex]);
  }

  return (
    <>
      <button
        className="surprise-button"
        type="button"
        disabled={matchingRecipes.length === 0}
        onClick={chooseRecipe}
      >
        Surprise me!
      </button>
      {recipe && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setRecipe(null);
          }}
        >
          <section
            className="surprise-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="surprise-title"
          >
            <button
              className="modal-close"
              type="button"
              aria-label="Close recipe suggestion"
              onClick={() => setRecipe(null)}
            >
              ×
            </button>
            <p className="home-page__eyebrow">Your next bite</p>
            <h2 id="surprise-title">{recipe.title}</h2>
            <p className="surprise-modal__meta">
              {recipe.cuisine} · {recipe.minutes} min · {recipe.difficulty}
            </p>
            <p>{recipe.description}</p>
            <Link
              className="feedback-page__link"
              href={`/recipe/${recipe.id}`}
              onClick={() => setRecipe(null)}
            >
              Cook this recipe
            </Link>
          </section>
        </div>
      )}
    </>
  );
}
