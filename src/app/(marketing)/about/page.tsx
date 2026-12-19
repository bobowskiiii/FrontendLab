import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O nas",
};

export default function AboutPage() {
  return (
    <>
      <h1>O nas</h1>
      <p>
        Blogownik to blog o frontendzie. Piszemy o React, Next.js i TypeScript – od podstaw po praktyczne wskazówki,
        które przydają się na co dzień przy budowaniu aplikacji webowych.
      </p>
      <p>
        Nasze wpisy są krótkie i konkretne: tłumaczymy, jak działają komponenty, routing, renderowanie po stronie
        serwera i optymalizacja, zawsze z przykładami kodu.
      </p>
    </>
  );
}
