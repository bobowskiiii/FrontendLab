import type { Book } from "../types";
import BookCard from "./BookCard";
import styles from "./BookList.module.css";

type BookListProps = {
  books: Book[];
  onSelect: (book: Book) => void;
};

export default function BookList({ books, onSelect }: BookListProps) {
  if (books.length === 0) {
    return <p className="muted">Brak książek spełniających kryteria.</p>;
  }

  return (
    <div className={styles.grid}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} onSelect={onSelect} />
      ))}
    </div>
  );
}
