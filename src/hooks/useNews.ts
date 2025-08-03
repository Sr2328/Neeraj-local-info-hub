import { useState, useEffect } from 'react';
import { NewsArticle } from '../types';
import { NewsApiService } from '../services/newsApi';

export const useNews = (category?: string) => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const newsService = NewsApiService.getInstance();

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const articles = category
        ? await newsService.getTopHeadlines(category)
        : await newsService.getTopHeadlines();
      setNews(articles);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    // Auto-refresh every 30 minutes
    const interval = setInterval(fetchNews, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [category]);

  return { news, loading, error, refetch: fetchNews };
};
