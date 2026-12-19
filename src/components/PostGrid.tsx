import type { PostWithAuthor } from "@/lib/api";
import PostCard from "./PostCard";

type PostGridProps = {
  posts: PostWithAuthor[];
};

export default function PostGrid({ posts }: PostGridProps) {
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export function PostGridSkeleton() {
  return <p className="muted">Ładowanie wpisów…</p>;
}
