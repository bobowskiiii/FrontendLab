import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";

export const metadata: Metadata = {
  title: "Wpisy",
};

export default async function PostsPage() {
  return (
    <>
      <h1>Wpisy</h1>
      <PostGrid posts={await getAllPosts()} />
    </>
  );
}
