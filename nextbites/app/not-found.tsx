import Link from "next/link";

export default function NotFound() {
  return (
    <main className="feedback-page">
      <p className="feedback-page__eyebrow">404 - Page not found</p>
      <h1 className="feedback-page__title">This recipe is off the menu.</h1>
      <p className="feedback-page__description">
        The page you are looking for may have moved or does not exist.
      </p>
      <Link className="feedback-page__link" href="/">
        Back to all recipes
      </Link>
    </main>
  );
}
