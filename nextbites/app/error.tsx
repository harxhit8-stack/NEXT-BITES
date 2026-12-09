"use client";

import { useEffect } from "react";

type ErrorBoundaryProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="feedback-page" role="alert">
      <p className="feedback-page__eyebrow">Something went wrong</p>
      <h1 className="feedback-page__title">We couldn&apos;t load this page.</h1>
      <p className="feedback-page__description">
        Please try again. Your recipes will be right here.
      </p>
      <button className="feedback-page__button" onClick={reset} type="button">
        Try again
      </button>
    </main>
  );
}
