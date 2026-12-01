"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type FavoritesContextValue = {
  favoriteIds: string[];
  isFavorite: (recipeId: string) => boolean;
  toggleFavorite: (recipeId: string) => void;
  savedOnly: boolean;
  setSavedOnly: (enabled: boolean) => void;
};

const STORAGE_KEY = "nextbites-favorite-recipe-ids";
const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const EMPTY_FAVORITES: string[] = [];
const FAVORITES_CHANGED_EVENT = "nextbites:favorites-changed";

let lastStoredValue: string | null | undefined;
let lastFavoriteIds: string[] = EMPTY_FAVORITES;

function getFavoriteSnapshot(): string[] {
  let storedValue: string | null;
  try {
    storedValue = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Unable to load saved recipes from local storage.", error);
    return EMPTY_FAVORITES;
  }

  if (storedValue === lastStoredValue) return lastFavoriteIds;

  lastStoredValue = storedValue;
  if (storedValue === null) {
    lastFavoriteIds = EMPTY_FAVORITES;
    return lastFavoriteIds;
  }

  try {
    const parsedValue: unknown = JSON.parse(storedValue);
    if (isStringArray(parsedValue)) {
      lastFavoriteIds = parsedValue;
    } else {
      console.error("Saved recipe data has an invalid format.");
      lastFavoriteIds = EMPTY_FAVORITES;
    }
  } catch (error) {
    console.error("Unable to parse saved recipe data.", error);
    lastFavoriteIds = EMPTY_FAVORITES;
  }

  return lastFavoriteIds;
}

function getServerFavoriteSnapshot() {
  return EMPTY_FAVORITES;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item: unknown) => typeof item === "string");
}

function subscribeToFavorites(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(FAVORITES_CHANGED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(FAVORITES_CHANGED_EVENT, onStoreChange);
  };
}

function saveFavoriteIds(ids: string[]) {
  try {
    const serializedIds = JSON.stringify(ids);
    window.localStorage.setItem(STORAGE_KEY, serializedIds);
    lastStoredValue = serializedIds;
    lastFavoriteIds = ids;
    window.dispatchEvent(new Event(FAVORITES_CHANGED_EVENT));
  } catch (error) {
    console.error("Unable to save recipes to local storage.", error);
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favoriteIds = useSyncExternalStore(
    subscribeToFavorites,
    getFavoriteSnapshot,
    getServerFavoriteSnapshot,
  );
  const [savedOnly, setSavedOnly] = useState(false);

  const toggleFavorite = useCallback((recipeId: string) => {
    saveFavoriteIds(
      favoriteIds.includes(recipeId)
        ? favoriteIds.filter((id) => id !== recipeId)
        : [...favoriteIds, recipeId],
    );
  }, [favoriteIds]);

  const value = useMemo(
    () => ({
      favoriteIds,
      isFavorite: (recipeId: string) => favoriteIds.includes(recipeId),
      toggleFavorite,
      savedOnly,
      setSavedOnly,
    }),
    [favoriteIds, savedOnly, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider.");
  }
  return context;
}
