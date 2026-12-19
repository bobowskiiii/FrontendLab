export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: "1px solid var(--border)", background: "var(--card)" }}>
      <div className="container" style={{ padding: "16px", textAlign: "center" }}>
        <p className="muted" style={{ margin: 0 }}>
          © {year} Blogownik
        </p>
      </div>
    </footer>
  );
}
