export type Recipe = {
  id: string;
  title: string;
  minutes: number;
  cuisine: string;
  description: string;
};

export const recipes: Recipe[] = [
  {
    id: "lemon-herb-pasta",
    title: "Lemon Herb Pasta",
    minutes: 25,
    cuisine: "Italian",
    description:
      "A bright, simple pasta tossed with fresh herbs, lemon, and parmesan.",
  },
  {
    id: "chickpea-curry",
    title: "Cozy Chickpea Curry",
    minutes: 35,
    cuisine: "Indian",
    description:
      "Tender chickpeas simmered in a warmly spiced tomato and coconut sauce.",
  },
  {
    id: "vegetable-tacos",
    title: "Roasted Vegetable Tacos",
    minutes: 30,
    cuisine: "Mexican",
    description:
      "Colorful roasted vegetables tucked into warm tortillas with a zesty topping.",
  },
  {
    id: "miso-salmon-bowl",
    title: "Miso Salmon Bowl",
    minutes: 40,
    cuisine: "Japanese",
    description:
      "Savory miso-glazed salmon served with fluffy rice and crisp vegetables.",
  },
];
