import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoverUrl, getPostBySlug } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Nie znaleziono wpisu" };
  }

  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  if (slug === "test-error") throw new Error("Testowy błąd");

  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Link href="/posts">← Wszystkie wpisy</Link>
      <h1>{post.title}</h1>
      <p className="muted">
        {post.author} · <time dateTime={post.date}>{post.date}</time>
      </p>
      <Image
        src={getCoverUrl(post.slug)}
        width={800}
        height={400}
        alt=""
        priority
        sizes="(max-width: 960px) 100vw, 700px"
        style={{ width: "100%", height: "auto", borderRadius: 12 }}
      />
      {post.content.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </article>
  );
}
