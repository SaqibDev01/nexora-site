export interface Category {
  slug: string;
  name: string;
  description: string;
  color: string;
  count?: number;
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  initials: string;
  color: string;
  bio: string;
  twitter?: string;
  count?: number;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorName?: string;
  tags: string[];
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  views: number;
  likes: number;
  content: string;
  // populated by the API / fallback layer
  authorInfo?: Author | null;
  categoryInfo?: Category | null;
}

export interface Tag {
  name: string;
  slug: string;
  count: number;
}

export interface Comment {
  id: string;
  postSlug: string;
  name: string;
  text: string;
  date: string;
}
