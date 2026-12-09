import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ maxWidth: "640px", margin: "0 auto", padding: "5rem 1.5rem", textAlign: "center" }}>
      <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ea580c", letterSpacing: "0.1em" }}>
        404 — NOT FOUND
      </p>
      <h1 style={{ fontSize: "2rem", margin: "0.5rem 0 1rem" }}>Recipe not found</h1>
      <p style={{ color: "#475569", marginBottom: "1.5rem" }}>
        We could not find the recipe you are looking for. It may have been moved or removed.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.5rem",
          backgroundColor: "#ea580c",
          color: "#ffffff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Back to all recipes
      </Link>
    </main>
  );
}