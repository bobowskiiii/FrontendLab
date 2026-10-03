import type { Book } from "../types";
import Badge from "./Badge";
import { stars, formatPrice } from "../utils";
import styles from "./BookCard.module.css";

type BookCardProps = { book: Book; onSelect: (book: Book) => void };

export default function BookCard({ book, onSelect }: BookCardProps) {
  const { title, author, year, genre, rating, price, available } = book;

  return (
    <article className={styles.card} onClick={() => onSelect(book)}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.meta}>
        {author} · {year}
      </p>
      <div className={styles.badges}>
        <Badge>{genre}</Badge>
        {available ? (
          <Badge tone="success">Dostępna</Badge>
        ) : (
          <Badge tone="warning">Brak w magazynie</Badge>
        )}
      </div>
      <div className={styles.footer}>
        <span className={styles.rating}>{stars(rating)}</span>
        <span className={styles.price}>{formatPrice(price)}</span>
      </div>
    </article>
  );
}
