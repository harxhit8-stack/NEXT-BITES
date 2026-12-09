export type Recipe = {
  id: string;
  title: string;
  minutes: number;
  cuisine: string;
  description: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "lemon-herb-pasta",
    title: "Lemon Herb Pasta",
    minutes: 25,
    cuisine: "Italian",
    description:
      "A bright, simple pasta tossed with fresh herbs, lemon, and parmesan.",
    ingredients: [
      "250 g spaghetti",
      "2 lemons",
      "1 cup grated parmesan",
      "Fresh parsley and basil",
      "2 tbsp olive oil",
    ],
    steps: [
      "Cook the spaghetti until al dente.",
      "Whisk lemon zest, lemon juice, olive oil, and parmesan.",
      "Toss with the pasta and fresh herbs.",
      "Serve immediately with extra parmesan.",
    ],
  },
  {
    id: "chickpea-curry",
    title: "Cozy Chickpea Curry",
    minutes: 35,
    cuisine: "Indian",
    description:
      "Tender chickpeas simmered in a warmly spiced tomato and coconut sauce.",
    ingredients: [
      "2 cans chickpeas",
      "1 onion",
      "1 can coconut milk",
      "1 can crushed tomatoes",
      "Curry powder and garlic",
    ],
    steps: [
      "Saute the onion and garlic until softened.",
      "Add curry powder and cook for one minute.",
      "Add chickpeas, tomatoes, and coconut milk.",
      "Simmer for 20 minutes and serve warm.",
    ],
  },
  {
    id: "vegetable-tacos",
    title: "Roasted Vegetable Tacos",
    minutes: 30,
    cuisine: "Mexican",
    description:
      "Colorful roasted vegetables tucked into warm tortillas with a zesty topping.",
    ingredients: [
      "8 small tortillas",
      "2 bell peppers",
      "1 zucchini",
      "1 red onion",
      "Lime and salsa",
    ],
    steps: [
      "Slice the vegetables and season with olive oil.",
      "Roast at 220 C until lightly browned.",
      "Warm the tortillas.",
      "Fill with vegetables, lime, and salsa.",
    ],
  },
  {
    id: "miso-salmon-bowl",
    title: "Miso Salmon Bowl",
    minutes: 40,
    cuisine: "Japanese",
    description:
      "Savory miso-glazed salmon served with fluffy rice and crisp vegetables.",
    ingredients: [
      "2 salmon fillets",
      "2 tbsp miso",
      "1 tbsp soy sauce",
      "2 cups cooked rice",
      "Cucumber and shredded carrot",
    ],
    steps: [
      "Mix miso and soy sauce.",
      "Brush the salmon with the glaze.",
      "Bake until cooked through.",
      "Serve over rice with cucumber and carrot.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
