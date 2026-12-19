import { getComments } from "@/lib/api";

export default async function Comments({ postId }: { postId: number }) {
  const comments = await getComments(postId);

  return (
    <section>
      <h2>Komentarze ({comments.length})</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
        {comments.map((comment) => (
          <li key={comment.id} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: 12 }}>
            <p style={{ margin: "0 0 4px", fontWeight: 600 }}>{comment.email}</p>
            <p style={{ margin: 0 }}>{comment.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CommentsSkeleton() {
  return <p className="muted">Ładowanie komentarzy…</p>;
}
