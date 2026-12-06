export interface NewsArticle {
  id: number;
  title: string;
  description: string;
  summary?: string | null;   // filled after AI summary
  sourceName: string;
  articleUrl: string;
  imageUrl?: string | null;  // ask backend to add this
  publishedAt: string;
}