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
      "12 oz pasta",
      "2 tbsp olive oil",
      "2 cloves garlic, minced",
      "1 lemon, zested and juiced",
      "1/3 cup grated parmesan",
      "1/4 cup chopped fresh parsley",
      "Salt and black pepper",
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
    description:
      "Tender chickpeas simmered in a warmly spiced tomato and coconut sauce.",
    ingredients: [
      "2 cans chickpeas, drained and rinsed",
      "1 tbsp vegetable oil",
      "1 yellow onion, diced",
      "2 cloves garlic, minced",
      "1 tbsp curry powder",
      "1 can (14 oz) crushed tomatoes",
      "1 can (13.5 oz) coconut milk",
      "Salt and chopped cilantro",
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
    description:
      "Colorful roasted vegetables tucked into warm tortillas with a zesty topping.",
    ingredients: [
      "1 red bell pepper, sliced",
      "1 zucchini, sliced",
      "1 red onion, sliced",
      "1 tbsp olive oil",
      "1 tsp ground cumin",
      "8 small corn tortillas",
      "1 avocado, sliced",
      "Lime wedges and chopped cilantro",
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
    description:
      "Savory miso-glazed salmon served with fluffy rice and crisp vegetables.",
    ingredients: [
      "4 salmon fillets",
      "2 tbsp white miso",
      "1 tbsp soy sauce",
      "1 tbsp honey",
      "1 cup uncooked rice",
      "1 cucumber, thinly sliced",
      "1 cup shelled edamame",
      "1 tsp sesame seeds",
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
