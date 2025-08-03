import { NewsArticle } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const NEWS_PROXY_URL = `${SUPABASE_URL}/functions/v1/news-proxy`;

export class NewsApiService {
  private static instance: NewsApiService;
  private cache: Map<string, { data: NewsArticle[]; timestamp: number }> =
    new Map();
  private readonly CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

  public static getInstance(): NewsApiService {
    if (!NewsApiService.instance) {
      NewsApiService.instance = new NewsApiService();
    }
    return NewsApiService.instance;
  }

  private async fetchNews(
    endpoint: 'top-headlines' | 'everything',
    params: Record<string, string>
  ): Promise<NewsArticle[]> {
    const cacheKey = `${endpoint}-${JSON.stringify(params)}`;
    const cached = this.cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    // If no Supabase URL is available, return demo data
    if (!SUPABASE_URL) {
      console.warn('No Supabase URL found, using demo data');
      return this.getDemoNews();
    }

    try {
      const queryParams = new URLSearchParams({
        endpoint,
        ...params,
      });

      const response = await fetch(`${NEWS_PROXY_URL}?${queryParams.toString()}`);
      
      if (!response.ok) {
        throw new Error(`News proxy error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.fallback) {
        console.warn('Using fallback news data:', data.error);
      }
      
      const articles = (data.articles || [])
        .filter((article: any) => 
          article.title && 
          article.title !== '[Removed]' && 
          article.description && 
          article.description !== '[Removed]'
        )
        .slice(0, parseInt(params.pageSize || '20'));

      this.cache.set(cacheKey, { data: articles, timestamp: Date.now() });
      return articles;
    } catch (error) {
      console.error('Error fetching news from API:', error);
      // Return demo data as fallback
      const demoData = this.getDemoNews();
      this.cache.set(cacheKey, { data: demoData, timestamp: Date.now() });
      return demoData;
    }
  }

  private getDemoNews(): NewsArticle[] {
    return [
      {
        title: 'Indian Markets Rally as Tech Stocks Lead the Charge',
        description:
          'Technology stocks led the charge as Indian markets posted strong gains amid positive earnings reports and favorable economic indicators.',
        url: '#',
        urlToImage:
          'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date().toISOString(),
        source: { name: 'Financial Express' },
        author: 'Market Reporter',
      },
      {
        title: 'RBI Announces New Monetary Policy',
        description:
          'The Reserve Bank of India unveils new policy measures aimed at controlling inflation while supporting economic growth.',
        url: '#',
        urlToImage:
          'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Banking Correspondent',
      },
      {
        title: 'Digital Currency Regulations: New Framework Announced',
        description:
          'Government announces comprehensive framework for digital currency regulation, bringing clarity to the crypto ecosystem.',
        url: '#',
        urlToImage:
          'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Policy Reporter',
      },
      {
        title: 'Auto Sector Sees Record Sales Growth',
        description:
          'Automobile manufacturers report exceptional quarterly results driven by increased consumer demand and export growth.',
        url: '#',
        urlToImage:
          'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Auto Reporter',
      },
      {
        title: 'Government Launches New Infrastructure Scheme',
        description:
          'Major infrastructure development program announced with focus on smart cities and digital connectivity.',
        url: '#',
        urlToImage:
          'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Policy Correspondent',
      },
      {
        title: 'Banking Sector Shows Robust Growth in Q4',
        description:
          'Major banks report strong quarterly results with improved asset quality and higher net interest margins.',
        url: '#',
        urlToImage:
          'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 18000000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Banking Reporter',
      },
    ];
  }

  // Fetch top headlines (default to India)
  async getTopHeadlines(
    category?: string,
    country: string = 'in'
  ): Promise<NewsArticle[]> {
    const params: Record<string, string> = { country, pageSize: '10' };
    if (category) params.category = category;

    return this.fetchNews('top-headlines', params);
  }

  // Shortcut for business category
  async getBusinessNews(): Promise<NewsArticle[]> {
    return this.getTopHeadlines('business');
  }

  // Search news by query
  async searchNews(query: string): Promise<NewsArticle[]> {
    if (!query.trim()) return [];
    
    return this.fetchNews('everything', {
      q: query,
      sortBy: 'publishedAt',
      pageSize: '20',
      domains: 'financialexpress.com,economictimes.indiatimes.com,business-standard.com,livemint.com',
    });
  }

  // Get news by specific sources
  async getNewsBySources(sources: string[]): Promise<NewsArticle[]> {
    return this.fetchNews('top-headlines', {
      sources: sources.join(','),
      pageSize: '20',
    });
  }

  // Get everything with more filters
  async getEverything(params: {
    q?: string;
    sources?: string;
    domains?: string;
    from?: string;
    to?: string;
    language?: string;
    sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
  }): Promise<NewsArticle[]> {
    const queryParams: Record<string, string> = {
      pageSize: '20',
      sortBy: params.sortBy || 'publishedAt',
    };

    if (params.q) queryParams.q = params.q;
    if (params.sources) queryParams.sources = params.sources;
    if (params.domains) queryParams.domains = params.domains;
    if (params.from) queryParams.from = params.from;
    if (params.to) queryParams.to = params.to;

    return this.fetchNews('everything', queryParams);
  }
}
