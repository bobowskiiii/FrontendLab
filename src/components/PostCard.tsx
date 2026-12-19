import Image from "next/image";
import Link from "next/link";
import { getCoverUrl, type Post } from "@/lib/posts";
import styles from "./PostCard.module.css";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className={styles.card}>
      <Image
        src={getCoverUrl(post.slug)}
        width={800}
        height={400}
        alt=""
        sizes="(max-width: 640px) 100vw, 300px"
        className={styles.image}
      />
      <div className={styles.body}>
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} className="tag">
              {tag}
            </Link>
          ))}
        </div>
        <h2 className={styles.title}>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="muted">{post.excerpt}</p>
        <p className={styles.meta}>
          {post.author} · <time dateTime={post.date}>{post.date}</time>
        </p>
      </div>
    </article>
  );
}
