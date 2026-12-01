"use client";

import { useState } from "react";
import type { Ingredient } from "../data/recipes";
import CookingChecklist from "./CookingChecklist";
import ServingScaler from "./ServingScaler";

type CookingModeProps = {
  ingredients: Ingredient[];
  steps: string[];
  baseServings: number;
};

export default function CookingMode({
  ingredients,
  steps,
  baseServings,
}: CookingModeProps) {
  const [servings, setServings] = useState(baseServings);

  return (
    <>
      <ServingScaler servings={servings} onServingsChange={setServings} />
      <CookingChecklist
        ingredients={ingredients}
        steps={steps}
        baseServings={baseServings}
        servings={servings}
      />
    </>
  );
}
