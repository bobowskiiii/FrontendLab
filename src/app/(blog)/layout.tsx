import Link from "next/link";
import { getUsers } from "@/lib/api";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const users = await getUsers();

  return (
    <div style={{ display: "grid", gap: 32, gridTemplateColumns: "minmax(0, 1fr) 200px", alignItems: "start" }}>
      <div>{children}</div>
      <aside style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
        <h2 style={{ fontSize: "1rem", marginTop: 0 }}>Autorzy</h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 }}>
          {users.map((user) => (
            <li key={user.id}>
              <Link href={`/posts?author=${user.id}`}>{user.name}</Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
