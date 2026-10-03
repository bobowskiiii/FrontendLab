import type { GenreFilter, SortKey } from "../types";
import styles from "./FilterBar.module.css";

type FilterBarProps = {
  query: string;
  genre: GenreFilter;
  onlyAvailable: boolean;
  sort: SortKey;
  onQueryChange: (query: string) => void;
  onGenreChange: (genre: GenreFilter) => void;
  onOnlyAvailableChange: (onlyAvailable: boolean) => void;
  onSortChange: (sort: SortKey) => void;
};

export default function FilterBar({
  query,
  genre,
  onlyAvailable,
  sort,
  onQueryChange,
  onGenreChange,
  onOnlyAvailableChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <label className={styles.search}>
        Szukaj
        <input
          type="search"
          value={query}
          placeholder="tytuł lub autor"
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>
      <label>
        Gatunek
        <select
          value={genre}
          onChange={(e) => onGenreChange(e.target.value as GenreFilter)}
        >
          <option value="wszystkie">wszystkie</option>
          <option value="fantastyka">fantastyka</option>
          <option value="kryminał">kryminał</option>
          <option value="reportaż">reportaż</option>
          <option value="informatyka">informatyka</option>
        </select>
      </label>
      <label>
        Sortuj
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
        >
          <option value="domyślnie">domyślnie</option>
          <option value="tytul-asc">tytuł A→Z</option>
          <option value="tytul-desc">tytuł Z→A</option>
          <option value="rok-desc">rok (najnowsze)</option>
          <option value="rok-asc">rok (najstarsze)</option>
          <option value="ocena-desc">ocena (najwyższa)</option>
          <option value="cena-asc">cena (rosnąco)</option>
          <option value="cena-desc">cena (malejąco)</option>
        </select>
      </label>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => onOnlyAvailableChange(e.target.checked)}
        />
        Tylko dostępne
      </label>
    </div>
  );
}
