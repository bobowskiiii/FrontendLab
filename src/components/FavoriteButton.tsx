"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "lab06-favorite-posts";

function readFavorites(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as number[]) : [];
  } catch {
    return [];
  }
}

export default function FavoriteButton({ postId }: { postId: number }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setIsFavorite(readFavorites().includes(postId));
  }, [postId]);

  function toggle() {
    const favorites = readFavorites();
    const next = favorites.includes(postId) ? favorites.filter((id) => id !== postId) : [...favorites, postId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setIsFavorite(next.includes(postId));
  }

  return (
    <button type="button" className="btn" aria-pressed={isFavorite} onClick={toggle}>
      {isFavorite ? "★ W ulubionych" : "☆ Dodaj do ulubionych"}
    </button>
  );
}
