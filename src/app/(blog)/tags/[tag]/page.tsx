import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return { title: `Tag: ${decoded}`, description: `Wpisy z tagiem ${decoded}` };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const posts = (await getAllPosts()).filter((post) => post.tags.includes(decoded));

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <Link href="/posts">← Wszystkie wpisy</Link>
      <h1>
        Tag: <span className="tag">{decoded}</span>
      </h1>
      <PostGrid posts={posts} />
    </>
  );
}
