import { useState } from "react";
import { books } from "./data/books";
import type { Book, GenreFilter, SortKey } from "./types";
import FilterBar from "./components/FilterBar";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";

export default function App() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<GenreFilter>("wszystkie");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sort, setSort] = useState<SortKey>("domyślnie");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const q = query.trim().toLowerCase();

  const visibleBooks = books.filter(
    (b) =>
      (genre === "wszystkie" || b.genre === genre) &&
      (!onlyAvailable || b.available) &&
      (q === "" ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)),
  );

  const sortedBooks = [...visibleBooks].sort((a, b) => {
    switch (sort) {
      case "tytul-asc":
        return a.title.localeCompare(b.title, "pl");
      case "tytul-desc":
        return b.title.localeCompare(a.title, "pl");
      case "rok-desc":
        return b.year - a.year;
      case "rok-asc":
        return a.year - b.year;
      case "ocena-desc":
        return b.rating - a.rating;
      case "cena-asc":
        return a.price - b.price;
      case "cena-desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <>
      <h1>📚 Katalog książek</h1>
      {selectedBook ? (
        <BookDetails book={selectedBook} onBack={() => setSelectedBook(null)} />
      ) : (
        <>
          <FilterBar
            query={query}
            genre={genre}
            onlyAvailable={onlyAvailable}
            sort={sort}
            onQueryChange={setQuery}
            onGenreChange={setGenre}
            onOnlyAvailableChange={setOnlyAvailable}
            onSortChange={setSort}
          />
          <p className="muted">Znaleziono: {sortedBooks.length}</p>
          <BookList books={sortedBooks} onSelect={setSelectedBook} />
        </>
      )}
    </>
  );
}
