import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getPostsWithAuthors, type PostWithAuthor } from "@/lib/api";
import PostGrid, { PostGridSkeleton } from "@/components/PostGrid";
import PostSearch from "@/components/PostSearch";
import { refreshPosts } from "./actions";

export const metadata: Metadata = {
  title: "Wpisy",
};

const PAGE_SIZE = 12;

const SORTS = {
  newest: { label: "Najnowsze", compare: (a: PostWithAuthor, b: PostWithAuthor) => b.id - a.id },
  oldest: { label: "Najstarsze", compare: (a: PostWithAuthor, b: PostWithAuthor) => a.id - b.id },
  "title-asc": { label: "Tytuł A–Z", compare: (a: PostWithAuthor, b: PostWithAuthor) => a.title.localeCompare(b.title) },
  "title-desc": { label: "Tytuł Z–A", compare: (a: PostWithAuthor, b: PostWithAuthor) => b.title.localeCompare(a.title) },
} as const;

type SortKey = keyof typeof SORTS;

type Filters = { author?: string; q?: string; sort?: string; page?: string };

type Props = {
  searchParams: Promise<Filters>;
};

function buildHref(filters: Filters, changes: Filters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...filters, ...changes })) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return query ? `/posts?${query}` : "/posts";
}

async function PostResults({ filters, sort, page }: { filters: Filters; sort: SortKey; page: number }) {
  const query = filters.q?.trim().toLowerCase() ?? "";

  const posts = (await getPostsWithAuthors())
    .filter(
      (post) =>
        (!filters.author || post.userId === Number(filters.author)) &&
        (!query || post.title.toLowerCase().includes(query) || post.body.toLowerCase().includes(query))
    )
    .sort(SORTS[sort].compare);

  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = posts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <>
      <p className="muted">Liczba wyników: {posts.length}</p>
      <PostGrid posts={visible} />
      {pageCount > 1 && (
        <nav aria-label="Paginacja" style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 24 }}>
          {currentPage > 1 && (
            <Link className="btn" href={buildHref(filters, { page: String(currentPage - 1) })}>
              ← Poprzednia
            </Link>
          )}
          <span className="muted">
            Strona {currentPage} z {pageCount}
          </span>
          {currentPage < pageCount && (
            <Link className="btn" href={buildHref(filters, { page: String(currentPage + 1) })}>
              Następna →
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

export default async function PostsPage({ searchParams }: Props) {
  const filters = await searchParams;
  const sort: SortKey = filters.sort && filters.sort in SORTS ? (filters.sort as SortKey) : "newest";
  const parsedPage = Number(filters.page);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <h1>Wpisy</h1>
        <form action={refreshPosts}>
          <button type="submit" className="btn">
            Odśwież
          </button>
        </form>
      </div>
      <Suspense>
        <PostSearch />
      </Suspense>
      <nav aria-label="Sortowanie" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0" }}>
        {(Object.keys(SORTS) as SortKey[]).map((key) => (
          <Link
            key={key}
            href={buildHref(filters, { sort: key, page: undefined })}
            className={key === sort ? "btn btn-primary" : "btn"}
            aria-current={key === sort ? "true" : undefined}
          >
            {SORTS[key].label}
          </Link>
        ))}
      </nav>
      <Suspense key={`${filters.q ?? ""}-${filters.author ?? ""}-${sort}-${page}`} fallback={<PostGridSkeleton />}>
        <PostResults filters={filters} sort={sort} page={page} />
      </Suspense>
    </>
  );
}
