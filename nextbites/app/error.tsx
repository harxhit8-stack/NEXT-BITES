"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container" style={{ textAlign: "center", padding: "5rem 1.5rem" }}>
      <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "#dc2626", letterSpacing: "0.1em" }}>
        SOMETHING WENT WRONG
      </p>
      <h1 style={{ fontSize: "2rem", margin: "0.5rem 0 1rem" }}>Unable to load ShipYard</h1>
      <p style={{ color: "#475569", marginBottom: "1.5rem" }}>
        An unexpected error occurred while loading this page.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        style={{
          padding: "0.75rem 1.5rem",
          backgroundColor: "#0f172a",
          color: "#ffffff",
          border: "none",
          borderRadius: "8px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Try again
      </button>
    </main>
  );
}