import Link from "next/link";
import { Suspense } from "react";
import { getRecipe } from "../../data/recipes";

type RecipePageProps = {
  params: Promise<{ id: string }>;
};

export default function RecipePage({ params }: RecipePageProps) {
  return (
    <main className="recipe-detail">
      <Suspense fallback={<p>Loading recipe...</p>}>
        <RecipeContent params={params} />
      </Suspense>
    </main>
  );
}

async function RecipeContent({ params }: RecipePageProps) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    return (
      <>
        <p>We couldn&apos;t find that recipe.</p>
        <Link className="recipe-detail__back" href="/">
          Back to all recipes
        </Link>
      </>
    );
  }

  return (
    <>
      <Link className="recipe-detail__back" href="/">
        &larr; Back to all recipes
      </Link>
      <header>
        <p className="recipe-detail__cuisine">{recipe.cuisine}</p>
        <h1 className="recipe-detail__title">{recipe.title}</h1>
        <p className="recipe-detail__description">{recipe.description}</p>
        <p className="recipe-detail__time">Ready in {recipe.minutes} minutes</p>
      </header>
      <section className="recipe-detail__section">
        <h2>Ingredients</h2>
        <ul className="recipe-detail__list">
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>
      <section className="recipe-detail__section">
        <h2>Steps</h2>
        <ol className="recipe-detail__list">
          {recipe.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </>
  );
}
