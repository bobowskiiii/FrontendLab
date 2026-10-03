export type Genre = "fantastyka" | "kryminał" | "reportaż" | "informatyka";

export type GenreFilter = Genre | "wszystkie";

export type SortKey =
  | "domyślnie"
  | "tytul-asc"
  | "tytul-desc"
  | "rok-desc"
  | "rok-asc"
  | "ocena-desc"
  | "cena-asc"
  | "cena-desc";

export type Book = {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: Genre;
  rating: number;
  price: number;
  available: boolean;
};
