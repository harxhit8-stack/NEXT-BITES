"use client";

type ServingScalerProps = {
  servings: number;
  onServingsChange: (servings: number) => void;
};

export default function ServingScaler({
  servings,
  onServingsChange,
}: ServingScalerProps) {
  return (
    <div className="serving-scaler" aria-label="Adjust recipe servings">
      <span>Servings</span>
      <button
        type="button"
        aria-label="Decrease servings"
        disabled={servings <= 1}
        onClick={() => onServingsChange(Math.max(1, servings - 1))}
      >
        −
      </button>
      <output aria-live="polite">{servings}</output>
      <button
        type="button"
        aria-label="Increase servings"
        disabled={servings >= 20}
        onClick={() => onServingsChange(Math.min(20, servings + 1))}
      >
        +
      </button>
    </div>
  );
}
