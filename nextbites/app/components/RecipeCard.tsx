import Link from "next/link";
import type { Recipe } from "../data/recipes";

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link className="recipe-card-link" href={`/recipe/${recipe.id}`}>
      <article className="recipe-card">
        <div className="recipe-card__meta">
          <span className="recipe-card__cuisine">{recipe.cuisine}</span>
          <span>{recipe.minutes} min</span>
        </div>
        <h2 className="recipe-card__title">{recipe.title}</h2>
        <p className="recipe-card__description">{recipe.description}</p>
      </article>
    </Link>
  );
}
