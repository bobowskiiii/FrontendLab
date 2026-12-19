import { getAllPosts } from "@/lib/posts";

// TODO (Zadanie 1): zamień tę stronę na hero + 3 najnowsze wpisy (komponent <PostGrid />)
export default async function HomePage() {
  const posts = await getAllPosts();

  return (
    <>
      <h1>Blogownik</h1>
      <p>Liczba wpisów: {posts.length}</p>
    </>
  );
}
