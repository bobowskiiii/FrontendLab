"use client";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section role="alert">
      <h2>Coś poszło nie tak</h2>
      <p className="error">{error.message}</p>
      <button className="btn btn-primary" onClick={() => reset()}>
        Spróbuj ponownie
      </button>
    </section>
  );
}
