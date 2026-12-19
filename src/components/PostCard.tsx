import Image from "next/image";
import Link from "next/link";
import { getCoverUrl, type PostWithAuthor } from "@/lib/api";
import styles from "./PostCard.module.css";

type PostCardProps = {
  post: PostWithAuthor;
};

export default function PostCard({ post }: PostCardProps) {
  const excerpt = post.body.length > 100 ? `${post.body.slice(0, 100)}…` : post.body;

  return (
    <article className={styles.card}>
      <Image
        src={getCoverUrl(post.id)}
        width={800}
        height={400}
        alt=""
        sizes="(max-width: 640px) 100vw, 300px"
        className={styles.image}
      />
      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        <p className="muted">{excerpt}</p>
        <p className={styles.meta}>{post.author.name}</p>
      </div>
    </article>
  );
}
