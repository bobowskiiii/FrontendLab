import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCoverUrl, getPostWithAuthor, getPosts } from "@/lib/api";
import Comments, { CommentsSkeleton } from "@/components/Comments";
import FavoriteButton from "@/components/FavoriteButton";

type Props = { params: Promise<{ id: string }> };

function parseId(id: string): number | null {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export async function generateStaticParams() {
  try {
    const posts = await getPosts();
    return posts.slice(0, 12).map((post) => ({ id: String(post.id) }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const n = parseId(id);
  const post = n ? await getPostWithAuthor(n) : null;

  if (!post) {
    return { title: "Nie znaleziono wpisu" };
  }

  return { title: post.title, description: post.body.slice(0, 160) };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const n = parseId(id);

  if (!n) {
    notFound();
  }

  const post = await getPostWithAuthor(n);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Link href="/posts">← Wszystkie wpisy</Link>
      <h1>{post.title}</h1>
      <p className="muted">
        {post.author.name} · {post.author.company.name}
      </p>
      <FavoriteButton postId={post.id} />
      <Image
        src={getCoverUrl(post.id)}
        width={800}
        height={400}
        alt=""
        priority
        sizes="(max-width: 960px) 100vw, 700px"
        style={{ width: "100%", height: "auto", borderRadius: 12 }}
      />
      <p>{post.body}</p>

      <Suspense fallback={<CommentsSkeleton />}>
        <Comments postId={post.id} />
      </Suspense>
    </article>
  );
}
