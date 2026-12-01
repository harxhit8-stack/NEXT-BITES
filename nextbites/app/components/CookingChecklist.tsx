"use client";

import { useEffect, useReducer, useState } from "react";
import type { Ingredient } from "../data/recipes";

type CookingChecklistProps = {
  ingredients: Ingredient[];
  steps: string[];
  baseServings: number;
  servings: number;
};

type TimerState = {
  durationMinutes: number;
  remainingSeconds: number;
  running: boolean;
};

type TimerAction =
  | { type: "start" }
  | { type: "pause" }
  | { type: "reset" }
  | { type: "set-duration"; minutes: number }
  | { type: "tick" };

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case "start":
      return state.remainingSeconds > 0 ? { ...state, running: true } : state;
    case "pause":
      return { ...state, running: false };
    case "reset":
      return {
        ...state,
        running: false,
        remainingSeconds: state.durationMinutes * 60,
      };
    case "set-duration":
      return {
        durationMinutes: action.minutes,
        remainingSeconds: action.minutes * 60,
        running: false,
      };
    case "tick":
      return state.remainingSeconds <= 1
        ? { ...state, remainingSeconds: 0, running: false }
        : { ...state, remainingSeconds: state.remainingSeconds - 1 };
  }
}

function formatAmount(amount: number, servings: number, baseServings: number) {
  const scaled = (amount * servings) / baseServings;
  const rounded = Math.round((scaled + Number.EPSILON) * 100) / 100;
  return String(rounded);
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

export default function CookingChecklist({
  ingredients,
  steps,
  baseServings,
  servings,
}: CookingChecklistProps) {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [timer, dispatchTimer] = useReducer(timerReducer, {
    durationMinutes: 5,
    remainingSeconds: 5 * 60,
    running: false,
  });

  const totalItems = ingredients.length + steps.length;
  const progress = totalItems
    ? Math.round((checkedItems.length / totalItems) * 100)
    : 0;

  useEffect(() => {
    if (!timer.running) return;
    const intervalId = window.setInterval(() => {
      dispatchTimer({ type: "tick" });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [timer.running]);

  function toggleItem(id: string) {
    setCheckedItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function updateDuration(value: number) {
    const minutes = Math.min(180, Math.max(1, value));
    dispatchTimer({ type: "set-duration", minutes });
  }

  return (
    <>
      <section className="recipe-detail__section cooking-progress">
        <div className="progress-heading">
          <h2>Cooking progress</h2>
          <span>{progress}% complete</span>
        </div>
        <progress value={progress} max="100" aria-label="Cooking completion progress">
          {progress}%
        </progress>
      </section>

      <section className="recipe-detail__section">
        <h2>Ingredients</h2>
        <ul className="checklist">
          {ingredients.map((ingredient, index) => {
            const itemId = `ingredient-${index}`;
            const amount =
              ingredient.amount === null
                ? ""
                : `${formatAmount(ingredient.amount, servings, baseServings)}${ingredient.unit ? ` ${ingredient.unit}` : ""} `;
            return (
              <li key={itemId}>
                <label className="checklist__item">
                  <input
                    type="checkbox"
                    checked={checkedItems.includes(itemId)}
                    onChange={() => toggleItem(itemId)}
                  />
                  <span>
                    {amount}
                    {ingredient.name}
                    {ingredient.amount === null && ingredient.unit
                      ? ` ${ingredient.unit}`
                      : ""}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="recipe-detail__section">
        <h2>Steps</h2>
        <ol className="checklist checklist--steps">
          {steps.map((step, index) => {
            const itemId = `step-${index}`;
            return (
              <li key={itemId}>
                <label className="checklist__item">
                  <input
                    type="checkbox"
                    checked={checkedItems.includes(itemId)}
                    onChange={() => toggleItem(itemId)}
                  />
                  <span>{step}</span>
                </label>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="recipe-detail__section timer-panel">
        <div>
          <p className="timer-panel__eyebrow">Step timer</p>
          <output className="timer-panel__display" aria-live="polite">
            {formatTime(timer.remainingSeconds)}
          </output>
        </div>
        <label className="timer-duration">
          Timer minutes
          <input
            type="number"
            min="1"
            max="180"
            value={timer.durationMinutes}
            onChange={(event) => updateDuration(Number(event.target.value) || 1)}
          />
        </label>
        <div className="timer-actions">
          <button
            type="button"
            onClick={() =>
              dispatchTimer({ type: timer.running ? "pause" : "start" })
            }
            disabled={!timer.running && timer.remainingSeconds === 0}
          >
            {timer.running ? "Pause" : "Start"}
          </button>
          <button
            className="timer-actions__secondary"
            type="button"
            onClick={() => dispatchTimer({ type: "reset" })}
          >
            Reset
          </button>
        </div>
      </section>
    </>
  );
}
