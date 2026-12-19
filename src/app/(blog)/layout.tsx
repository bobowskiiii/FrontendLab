import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const tags = await getAllTags();

  return (
    <div style={{ display: "grid", gap: 32, gridTemplateColumns: "minmax(0, 1fr) 200px", alignItems: "start" }}>
      <div>{children}</div>
      <aside style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
        <h2 style={{ fontSize: "1rem", marginTop: 0 }}>Tagi</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {tags.map((tag) => (
            <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} className="tag">
              {tag}
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
