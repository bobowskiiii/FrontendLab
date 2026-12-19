import type { Metadata } from "next";
import { getPostsWithAuthors } from "@/lib/api";
import PostGrid from "@/components/PostGrid";

export const metadata: Metadata = {
  title: "Wpisy",
};

type Props = {
  searchParams: Promise<{ author?: string; q?: string }>;
};

export default async function PostsPage({ searchParams }: Props) {
  const { author, q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";

  const posts = (await getPostsWithAuthors()).filter(
    (post) =>
      (!author || post.userId === Number(author)) &&
      (!query || post.title.toLowerCase().includes(query) || post.body.toLowerCase().includes(query))
  );

  return (
    <>
      <h1>Wpisy</h1>
      <p className="muted">Liczba wyników: {posts.length}</p>
      <PostGrid posts={posts} />
    </>
  );
}
