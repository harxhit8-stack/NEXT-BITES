export default function Loading() {
  return (
    <main className="feedback-page" aria-busy="true" aria-live="polite">
      <p className="feedback-page__eyebrow">Please wait</p>
      <h1 className="feedback-page__title">Loading recipes...</h1>
    </main>
  );
}
