import type { Recipe } from "../data/recipes";
import FavoriteButton from "./FavoriteButton";
import Link from "next/link";

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <div className="recipe-card__topline">
        <div className="recipe-card__meta">
          <span className="recipe-card__cuisine">{recipe.cuisine}</span>
          <span>{recipe.minutes} min</span>
        </div>
        <FavoriteButton recipeId={recipe.id} recipeTitle={recipe.title} />
      </div>
      <p className="recipe-card__category">{recipe.category} · {recipe.difficulty}</p>
      <Link className="recipe-card-link" href={`/recipe/${recipe.id}`}>
        <h2 className="recipe-card__title">{recipe.title}</h2>
        <p className="recipe-card__description">{recipe.description}</p>
        <span className="recipe-card__cook-link">View recipe <span aria-hidden="true">→</span></span>
      </Link>
    </article>
  );
}
