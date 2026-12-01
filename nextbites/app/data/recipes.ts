export type RecipeDifficulty = "Easy" | "Medium" | "Hard";

export interface Ingredient {
  amount: number | null;
  unit: string;
  name: string;
}

export interface Recipe {
  id: string;
  title: string;
  minutes: number;
  cuisine: string;
  category: string;
  difficulty: RecipeDifficulty;
  popularity: number;
  servings: number;
  description: string;
  ingredients: Ingredient[];
  steps: string[];
}

export const recipes: Recipe[] = [
  {
    id: "lemon-herb-pasta",
    title: "Lemon Herb Pasta",
    minutes: 25,
    cuisine: "Italian",
    category: "Pasta",
    difficulty: "Easy",
    popularity: 96,
    servings: 2,
    description:
      "A bright, simple pasta tossed with fresh herbs, lemon, and parmesan.",
    ingredients: [
      { amount: 12, unit: "oz", name: "pasta" },
      { amount: 2, unit: "tbsp", name: "olive oil" },
      { amount: 2, unit: "cloves", name: "garlic, minced" },
      { amount: 1, unit: "", name: "lemon, zested and juiced" },
      { amount: 0.33, unit: "cup", name: "grated parmesan" },
      { amount: 0.25, unit: "cup", name: "chopped fresh parsley" },
      { amount: null, unit: "to taste", name: "salt and black pepper" },
    ],
    steps: [
      "Cook the pasta in salted water according to the package directions. Reserve 1/2 cup of pasta water, then drain.",
      "Warm the olive oil in a skillet over medium heat. Add the garlic and cook for 30 seconds.",
      "Add the lemon zest, lemon juice, parmesan, and a splash of reserved pasta water.",
      "Toss in the pasta and parsley. Season with salt and pepper, then serve warm.",
    ],
  },
  {
    id: "chickpea-curry",
    title: "Cozy Chickpea Curry",
    minutes: 35,
    cuisine: "Indian",
    category: "Curry",
    difficulty: "Easy",
    popularity: 92,
    servings: 4,
    description:
      "Tender chickpeas simmered in a warmly spiced tomato and coconut sauce.",
    ingredients: [
      { amount: 2, unit: "cans", name: "chickpeas, drained and rinsed" },
      { amount: 1, unit: "tbsp", name: "vegetable oil" },
      { amount: 1, unit: "", name: "yellow onion, diced" },
      { amount: 2, unit: "cloves", name: "garlic, minced" },
      { amount: 1, unit: "tbsp", name: "curry powder" },
      { amount: 1, unit: "can (14 oz)", name: "crushed tomatoes" },
      { amount: 1, unit: "can (13.5 oz)", name: "coconut milk" },
      { amount: null, unit: "to taste", name: "salt and chopped cilantro" },
    ],
    steps: [
      "Heat the oil in a large pot over medium heat. Add the onion and cook until softened, about 5 minutes.",
      "Stir in the garlic and curry powder and cook for 1 minute.",
      "Add the chickpeas, crushed tomatoes, and coconut milk. Stir to combine.",
      "Simmer uncovered for 20 minutes, stirring occasionally. Season with salt and finish with cilantro.",
    ],
  },
  {
    id: "vegetable-tacos",
    title: "Roasted Vegetable Tacos",
    minutes: 30,
    cuisine: "Mexican",
    category: "Tacos",
    difficulty: "Medium",
    popularity: 88,
    servings: 4,
    description:
      "Colorful roasted vegetables tucked into warm tortillas with a zesty topping.",
    ingredients: [
      { amount: 1, unit: "", name: "red bell pepper, sliced" },
      { amount: 1, unit: "", name: "zucchini, sliced" },
      { amount: 1, unit: "", name: "red onion, sliced" },
      { amount: 1, unit: "tbsp", name: "olive oil" },
      { amount: 1, unit: "tsp", name: "ground cumin" },
      { amount: 8, unit: "", name: "small corn tortillas" },
      { amount: 1, unit: "", name: "avocado, sliced" },
      { amount: null, unit: "to taste", name: "lime wedges and chopped cilantro" },
    ],
    steps: [
      "Heat the oven to 425 degrees F (220 degrees C). Toss the pepper, zucchini, and onion with olive oil and cumin.",
      "Spread the vegetables on a baking sheet and roast for 18 to 20 minutes, turning once.",
      "Warm the tortillas in a dry skillet or in the oven.",
      "Fill each tortilla with roasted vegetables. Top with avocado, cilantro, and a squeeze of lime.",
    ],
  },
  {
    id: "miso-salmon-bowl",
    title: "Miso Salmon Bowl",
    minutes: 40,
    cuisine: "Japanese",
    category: "Seafood",
    difficulty: "Hard",
    popularity: 94,
    servings: 4,
    description:
      "Savory miso-glazed salmon served with fluffy rice and crisp vegetables.",
    ingredients: [
      { amount: 4, unit: "", name: "salmon fillets" },
      { amount: 2, unit: "tbsp", name: "white miso" },
      { amount: 1, unit: "tbsp", name: "soy sauce" },
      { amount: 1, unit: "tbsp", name: "honey" },
      { amount: 1, unit: "cup", name: "uncooked rice" },
      { amount: 1, unit: "", name: "cucumber, thinly sliced" },
      { amount: 1, unit: "cup", name: "shelled edamame" },
      { amount: 1, unit: "tsp", name: "sesame seeds" },
    ],
    steps: [
      "Cook the rice according to the package directions.",
      "Whisk together the miso, soy sauce, and honey. Brush the mixture over the salmon.",
      "Bake the salmon at 400 degrees F (200 degrees C) for 12 to 15 minutes, until it flakes easily.",
      "Divide the rice among bowls. Add salmon, cucumber, and edamame, then finish with sesame seeds.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
