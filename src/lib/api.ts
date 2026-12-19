const API_URL = "https://jsonplaceholder.typicode.com";

export type ApiPost = { userId: number; id: number; title: string; body: string };
export type ApiUser = { id: number; name: string; username: string; email: string; company: { name: string } };
export type ApiComment = { postId: number; id: number; name: string; email: string; body: string };
export type PostWithAuthor = ApiPost & { author: ApiUser };

async function fetchJson<T>(path: string, revalidate = 3600): Promise<T> {
  const delay = Number(process.env.DEMO_DELAY_MS ?? 0);
  if (delay > 0) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  const res = await fetch(API_URL + path, { next: { revalidate } });
  if (!res.ok) {
    throw new Error(`Błąd API ${res.status}: ${path}`);
  }
  return res.json() as Promise<T>;
}

export function getUsers(): Promise<ApiUser[]> {
  return fetchJson<ApiUser[]>("/users");
}

export function getPosts(): Promise<ApiPost[]> {
  return fetchJson<ApiPost[]>("/posts");
}

export async function getPostsWithAuthors(): Promise<PostWithAuthor[]> {
  const [posts, users] = await Promise.all([getPosts(), getUsers()]);
  const usersById = new Map(users.map((user) => [user.id, user]));
  return posts.flatMap((post) => {
    const author = usersById.get(post.userId);
    return author ? [{ ...post, author }] : [];
  });
}

export async function getPostWithAuthor(id: number): Promise<PostWithAuthor | null> {
  const res = await fetch(`${API_URL}/posts/${id}`, { next: { revalidate: 3600 } });
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Błąd API ${res.status}: /posts/${id}`);
  }
  const post = (await res.json()) as ApiPost;
  const author = await fetchJson<ApiUser>(`/users/${post.userId}`);
  return { ...post, author };
}

export function getComments(postId: number): Promise<ApiComment[]> {
  return fetchJson<ApiComment[]>(`/posts/${postId}/comments`, 60);
}

export function getCoverUrl(id: number): string {
  return `https://picsum.photos/seed/post-${id}/800/400`;
}
