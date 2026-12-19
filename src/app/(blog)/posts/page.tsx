import type { Metadata } from "next";
import { Suspense } from "react";
import { getPostsWithAuthors } from "@/lib/api";
import PostGrid, { PostGridSkeleton } from "@/components/PostGrid";
import PostSearch from "@/components/PostSearch";

export const metadata: Metadata = {
  title: "Wpisy",
};

type Props = {
  searchParams: Promise<{ author?: string; q?: string }>;
};

async function PostResults({ author, q }: { author?: string; q?: string }) {
  const query = q?.trim().toLowerCase() ?? "";

  const posts = (await getPostsWithAuthors()).filter(
    (post) =>
      (!author || post.userId === Number(author)) &&
      (!query || post.title.toLowerCase().includes(query) || post.body.toLowerCase().includes(query))
  );

  return (
    <>
      <p className="muted">Liczba wyników: {posts.length}</p>
      <PostGrid posts={posts} />
    </>
  );
}

export default async function PostsPage({ searchParams }: Props) {
  const { author, q } = await searchParams;

  return (
    <>
      <h1>Wpisy</h1>
      <Suspense>
        <PostSearch />
      </Suspense>
      <Suspense key={`${q ?? ""}-${author ?? ""}`} fallback={<PostGridSkeleton />}>
        <PostResults author={author} q={q} />
      </Suspense>
    </>
  );
}
