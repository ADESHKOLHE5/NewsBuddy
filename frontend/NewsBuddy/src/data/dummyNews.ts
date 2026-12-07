import type { Category, NewsArticle } from "../types/news";

export const categories: Category[] = [
  { id: 1, name: "Technology" },
  { id: 2, name: "Startups" },
  { id: 3, name: "Sports" },
  { id: 4, name: "Entertainment" },
  { id: 5, name: "Gaming" },
  { id: 6, name: "Career" },
];

export const news: NewsArticle[] = Array.from({ length: 12 }, (_, i) => ({
  id: 101 + i,
  title: `${categories[i % 6].name} headline number ${i + 1} goes here`,
  description: "A short description of the story that explains what happened.",
  summary: null,
  sourceName: ["The Daily", "Tech Wire", "Sports Hub"][i % 3],
  articleUrl: "https://example.com",
  imageUrl: `https://picsum.photos/seed/${i + 20}/800/500`,
  categoryId: categories[i % 6].id,
  publishedAt: "2026-12-06T09:00:00",
}));