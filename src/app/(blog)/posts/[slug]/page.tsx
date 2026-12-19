import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoverUrl, getPostWithAuthor } from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostWithAuthor(Number(slug));

  if (!post) {
    return { title: "Nie znaleziono wpisu" };
  }

  return { title: post.title, description: post.body.slice(0, 100) };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  if (slug === "test-error") throw new Error("Testowy błąd");

  const post = await getPostWithAuthor(Number(slug));

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Link href="/posts">← Wszystkie wpisy</Link>
      <h1>{post.title}</h1>
      <p className="muted">{post.author.name}</p>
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
    </article>
  );
}
