/** Join class names, dropping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

import type { Post, Author } from "./types";

/**
 * The author to show for a post. A custom name typed in the admin
 * (authorName) wins; otherwise the linked author record; otherwise a
 * sensible fallback. Always returns something an Avatar can render.
 */
export function displayAuthor(post: Post): Author {
  if (post.authorName && post.authorName.trim()) {
    const name = post.authorName.trim();
    const initials =
      name
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "A";
    return { slug: "", name, role: "Contributor", initials, color: "#B5502B", bio: "" };
  }
  if (post.authorInfo) return post.authorInfo;
  return { slug: "", name: "Editor", role: "", initials: "E", color: "#B5502B", bio: "" };
}

/** "2026-07-18" -> "18 July 2026" */
export function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

/** "2026-07-18" -> "Jul 18" (compact) */
export function formatDateShort(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  } catch {
    return iso;
  }
}

/** Build a sized Pexels URL from any Pexels image URL. */
export function pexels(url: string, width = 1200): string {
  if (!url) return url;
  if (url.includes("images.pexels.com")) {
    const base = url.split("?")[0];
    return `${base}?auto=compress&cs=tinysrgb&w=${width}`;
  }
  return url;
}

/** Rough word count from an HTML string. */
export function wordCount(html: string): number {
  return html
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Pull <h2> headings out of post HTML to build a table of contents. */
export function extractHeadings(html: string): { id: string; text: string }[] {
  const matches = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)];
  return matches.map((m) => {
    const text = m[1].replace(/<[^>]+>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    return { id, text };
  });
}

/** Add id attributes to <h2> tags so the TOC can link to them. */
export function addHeadingIds(html: string): string {
  return html.replace(/<h2[^>]*>(.*?)<\/h2>/g, (_full, inner) => {
    const text = String(inner).replace(/<[^>]+>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    return `<h2 id="${id}">${inner}</h2>`;
  });
}
