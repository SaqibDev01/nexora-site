/**
 * Data layer for the frontend.
 *
 * Every function first tries the live backend API. If the backend is not
 * running (or errors), it transparently falls back to the bundled
 * content.json so the site always renders. This means you can demo the
 * whole frontend without starting the backend, you just lose the dynamic
 * bits (likes, admin, newsletter persistence).
 */
import type { Post, Category, Author, Tag } from "./types";
import content from "@/data/content.json";

/*
 * In development the backend is assumed to be on :5000 so `npm run dev` works
 * with zero config. In production the URL must be set explicitly — otherwise
 * every render would open a doomed connection to localhost:5000 before falling
 * back, and a deployed https:// page fetching http://localhost is blocked as
 * mixed content anyway. Empty here means "no backend": go straight to the
 * bundled content.json.
 */
const API =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "");

const localPosts = content.posts as unknown as Post[];
const localCategories = content.categories as unknown as Category[];
const localAuthors = content.authors as unknown as Author[];

function expand(post: Post): Post {
  return {
    ...post,
    authorInfo: localAuthors.find((a) => a.slug === post.author) || null,
    categoryInfo: localCategories.find((c) => c.slug === post.category) || null,
  };
}

async function tryFetch<T>(path: string, fallback: () => T): Promise<T> {
  if (!API) return fallback();
  try {
    // Cache responses briefly so repeat page loads are instant, while new
    // posts published in the admin still appear on listings within a minute.
    const res = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch {
    return fallback();
  }
}

export interface PostQuery {
  category?: string;
  tag?: string;
  author?: string;
  q?: string;
  featured?: boolean;
  limit?: number;
  exclude?: string;
}

export async function getPosts(query: PostQuery = {}): Promise<Post[]> {
  const params = new URLSearchParams();
  if (query.category) params.set("category", query.category);
  if (query.tag) params.set("tag", query.tag);
  if (query.author) params.set("author", query.author);
  if (query.q) params.set("q", query.q);
  if (query.featured) params.set("featured", "true");
  if (query.limit) params.set("limit", String(query.limit));
  if (query.exclude) params.set("exclude", query.exclude);
  const qs = params.toString();

  return tryFetch<Post[]>(`/api/posts${qs ? `?${qs}` : ""}`, () => {
    let posts = localPosts.map(expand);
    if (query.category) posts = posts.filter((p) => p.category === query.category);
    if (query.author) posts = posts.filter((p) => p.author === query.author);
    if (query.tag)
      posts = posts.filter((p) =>
        (p.tags || []).map((t) => t.toLowerCase()).includes(query.tag!.toLowerCase())
      );
    if (query.featured) posts = posts.filter((p) => p.featured);
    if (query.exclude) posts = posts.filter((p) => p.slug !== query.exclude && p.id !== query.exclude);
    if (query.q) {
      const n = query.q.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(n) ||
          p.excerpt.toLowerCase().includes(n) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(n)) ||
          p.content.toLowerCase().includes(n)
      );
    }
    posts.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
    if (query.limit) posts = posts.slice(0, query.limit);
    return posts;
  });
}

export async function getPost(slug: string): Promise<Post | null> {
  return tryFetch<Post | null>(`/api/posts/${slug}`, () => {
    const post = localPosts.find((p) => p.slug === slug);
    return post ? expand(post) : null;
  });
}

export async function getCategories(): Promise<Category[]> {
  return tryFetch<Category[]>(`/api/categories`, () =>
    localCategories.map((c) => ({
      ...c,
      count: localPosts.filter((p) => p.category === c.slug).length,
    }))
  );
}

export async function getCategory(
  slug: string
): Promise<(Category & { posts: Post[] }) | null> {
  return tryFetch(`/api/categories/${slug}`, () => {
    const category = localCategories.find((c) => c.slug === slug);
    if (!category) return null;
    const posts = localPosts
      .filter((p) => p.category === slug)
      .map(expand)
      .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
    return { ...category, posts };
  });
}

export async function getAuthors(): Promise<Author[]> {
  return tryFetch<Author[]>(`/api/authors`, () =>
    localAuthors.map((a) => ({
      ...a,
      count: localPosts.filter((p) => p.author === a.slug).length,
    }))
  );
}

export async function getAuthor(
  slug: string
): Promise<(Author & { posts: Post[] }) | null> {
  return tryFetch(`/api/authors/${slug}`, () => {
    const author = localAuthors.find((a) => a.slug === slug);
    if (!author) return null;
    const posts = localPosts
      .filter((p) => p.author === slug)
      .map(expand)
      .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
    return { ...author, posts };
  });
}

export async function getTags(): Promise<Tag[]> {
  return tryFetch<Tag[]>(`/api/tags`, () => {
    const counts: Record<string, number> = {};
    localPosts.forEach((p) => (p.tags || []).forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
    return Object.entries(counts)
      .map(([name, count]) => ({ name, slug: name.toLowerCase().replace(/\s+/g, "-"), count }))
      .sort((a, b) => b.count - a.count);
  });
}

/**
 * Base URL for browser-side calls (likes, comments, newsletter, contact).
 * Returns "" when no backend is configured — callers must check `hasApi()`
 * first rather than firing a request that cannot succeed.
 */
export function apiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "")
  );
}

/** Whether a backend is configured for browser-side calls. */
export function hasApi(): boolean {
  return apiBase() !== "";
}
