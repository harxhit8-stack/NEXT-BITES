import RecipeGrid from "./components/RecipeGrid";
import { recipes } from "./data/recipes";

export default function HomePage() {
  return (
    <main className="home-page">
      <p className="home-page__eyebrow">Good food, made easy</p>
      <h1 className="home-page__title">Find your next favorite bite.</h1>
      <p className="home-page__intro">
        Explore approachable recipes from around the world, ready for your
        everyday table.
      </p>
      <p className="home-page__count">{recipes.length} recipes to inspire your next meal</p>
      <RecipeGrid recipes={recipes} />
    </main>
  );
}
