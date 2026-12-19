import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ textAlign: "center", padding: "48px 0" }}>
      <h1>404 – Nie znaleziono strony</h1>
      <p className="muted">Strona, której szukasz, nie istnieje lub została przeniesiona.</p>
      <Link href="/" className="btn btn-primary">
        Wróć na stronę główną
      </Link>
    </section>
  );
}
