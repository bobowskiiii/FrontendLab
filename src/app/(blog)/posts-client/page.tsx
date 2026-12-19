"use client";

import { useEffect, useState } from "react";
import type { ApiPost, ApiUser, PostWithAuthor } from "@/lib/api";
import PostGrid, { PostGridSkeleton } from "@/components/PostGrid";

const API_URL = "https://jsonplaceholder.typicode.com";

export default function ClientPostsPage() {
  const [posts, setPosts] = useState<PostWithAuthor[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      fetch(`${API_URL}/posts`, { signal: controller.signal }).then((res) => res.json() as Promise<ApiPost[]>),
      fetch(`${API_URL}/users`, { signal: controller.signal }).then((res) => res.json() as Promise<ApiUser[]>),
    ])
      .then(([apiPosts, users]) => {
        const usersById = new Map(users.map((user) => [user.id, user]));
        setPosts(
          apiPosts.flatMap((post) => {
            const author = usersById.get(post.userId);
            return author ? [{ ...post, author }] : [];
          })
        );
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      });

    return () => controller.abort();
  }, []);

  return (
    <>
      <h1>Wpisy (wersja kliencka)</h1>
      {error && <p className="error">{error}</p>}
      {posts ? (
        <>
          <p className="muted">Liczba wyników: {posts.length}</p>
          <PostGrid posts={posts} />
        </>
      ) : (
        !error && <PostGridSkeleton />
      )}
    </>
  );
}
