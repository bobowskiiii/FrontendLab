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

## Lab 6 – Pytanie: dlaczego localStorage czytamy w useEffect, a nie w inicjalizatorze useState?

Komponent kliencki jest najpierw renderowany na serwerze, gdzie nie ma `localStorage`, więc serwer zawsze wygeneruje stan „nie w ulubionych”. Gdyby inicjalizator `useState` czytał `localStorage` w przeglądarce, pierwszy render klienta różniłby się od HTML-a z serwera i React zgłosiłby błąd hydratacji. `useEffect` uruchamia się dopiero po hydratacji, więc pierwszy render jest identyczny na serwerze i kliencie, a stan z `localStorage` ustawiamy chwilę później.

## Lab 6 – Zadanie 6: eksperymenty z cache

Przy `revalidate: 60` w `getComments` trasa `/posts/[id]` była oznaczona `●` (SSG – 12 wpisów wygenerowanych podczas budowania, odświeżanych co minutę), a po zmianie na `revalidate: 0` (`no-store`) zmieniła się na `ƒ` (renderowana na żądanie przy każdym wejściu). Statyczność daje szybkie odpowiedzi z gotowego HTML-a i mniejsze obciążenie serwera i API, kosztem danych nieaktualnych przez czas `revalidate`. Dynamiczność daje zawsze świeże dane, ale każde wejście oznacza render i zapytania do API. `no-store` wybrałbym dla danych, które muszą być zawsze aktualne lub zależą od użytkownika – np. koszyk, stan konta, powiadomienia, ceny czy dostępność w czasie rzeczywistym.
