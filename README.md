# Blogownik – Lab 5 i 6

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

## Lab 6 – localStorage w useEffect

Na serwerze nie ma `localStorage`, więc serwer zawsze renderuje przycisk jako „nie w ulubionych”. Odczyt w `useState` sprawiłby, że pierwszy render w przeglądarce różniłby się od serwera i pojawiłby się błąd hydratacji. `useEffect` działa dopiero po hydratacji, więc tego problemu nie ma.

## Lab 6 – cache

Z `revalidate: 60` trasa `/posts/[id]` ma symbol `●` (SSG), a z `revalidate: 0` – `ƒ` (dynamiczna). Statyczność daje szybkie strony i mniej zapytań do API, a dynamiczność zawsze świeże dane. `no-store` wybrałbym dla danych, które muszą być zawsze aktualne, np. koszyka albo powiadomień.
