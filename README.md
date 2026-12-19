# Blogownik – Lab 5

Blog o frontendzie zbudowany w Next.js (App Router, TypeScript).

## Uruchomienie

```bash
npm install
npm run dev
```

## Pytanie: dlaczego Navbar musi mieć "use client", a Footer nie?

`Navbar` korzysta z hooka `usePathname()`, który odczytuje bieżący adres w przeglądarce i reaguje na nawigację po stronie klienta, aby wyróżnić aktywny link. Hooki działają tylko w komponentach klienckich, dlatego plik musi zaczynać się od `"use client"`.

`Footer` nie ma stanu, efektów ani obsługi zdarzeń – wyświetla tylko statyczną treść i rok z `new Date().getFullYear()`. Może więc być komponentem serwerowym, renderowanym do HTML na serwerze.

Wpływ na JS: kod komponentów klienckich (i ich zależności) trafia do paczki JavaScript wysyłanej do przeglądarki i jest tam hydratowany. Kod komponentów serwerowych nie trafia do przeglądarki wcale – przeglądarka dostaje tylko gotowy HTML. Dlatego `"use client"` stosujemy tylko tam, gdzie to konieczne (Navbar), a resztę (Footer, strony, karty) zostawiamy na serwerze, co zmniejsza ilość JS.
