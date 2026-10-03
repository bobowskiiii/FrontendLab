import type { Book } from "../types";
import Badge from "./Badge";
import { stars, formatPrice } from "../utils";
import styles from "./BookDetails.module.css";

type BookDetailsProps = {
  book: Book;
  onBack: () => void;
};

export default function BookDetails({ book, onBack }: BookDetailsProps) {
  const { title, author, year, genre, rating, price, available } = book;

  return (
    <article className={styles.details}>
      <button onClick={onBack}>← Wróć do listy</button>
      <h2 className={styles.title}>{title}</h2>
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
      <dl className={styles.specs}>
        <div>
          <dt>Ocena</dt>
          <dd className={styles.rating}>{stars(rating)}</dd>
        </div>
        <div>
          <dt>Cena</dt>
          <dd className={styles.price}>{formatPrice(price)}</dd>
        </div>
        <div>
          <dt>Rok wydania</dt>
          <dd>{year}</dd>
        </div>
      </dl>
    </article>
  );
}
