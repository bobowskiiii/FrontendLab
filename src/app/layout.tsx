import "./globals.css";

// TODO (Zadanie 2): dodaj metadata (title.template), czcionkę z next/font oraz <Navbar /> i <Footer />
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
