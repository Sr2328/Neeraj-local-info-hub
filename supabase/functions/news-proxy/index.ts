const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface NewsApiResponse {
  status: string;
  totalResults: number;
  articles: any[];
  message?: string;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const endpoint = url.searchParams.get('endpoint') || 'top-headlines';
    const category = url.searchParams.get('category');
    const country = url.searchParams.get('country') || 'in';
    const pageSize = url.searchParams.get('pageSize') || '10';
    const q = url.searchParams.get('q');
    const sources = url.searchParams.get('sources');
    const domains = url.searchParams.get('domains');
    const sortBy = url.searchParams.get('sortBy') || 'publishedAt';

    // Get API key from environment
    const apiKey = Deno.env.get('NEWS_API_KEY');
    if (!apiKey) {
      throw new Error('NEWS_API_KEY not configured');
    }

    // Build News API URL
    const newsApiUrl = new URL(`https://newsapi.org/v2/${endpoint}`);
    
    // Add parameters based on endpoint
    if (endpoint === 'top-headlines') {
      newsApiUrl.searchParams.set('country', country);
      newsApiUrl.searchParams.set('pageSize', pageSize);
      if (category) newsApiUrl.searchParams.set('category', category);
      if (sources) newsApiUrl.searchParams.set('sources', sources);
    } else if (endpoint === 'everything') {
      newsApiUrl.searchParams.set('pageSize', pageSize);
      newsApiUrl.searchParams.set('sortBy', sortBy);
      newsApiUrl.searchParams.set('language', 'en');
      if (q) newsApiUrl.searchParams.set('q', q);
      if (sources) newsApiUrl.searchParams.set('sources', sources);
      if (domains) newsApiUrl.searchParams.set('domains', domains);
    }

    newsApiUrl.searchParams.set('apiKey', apiKey);

    // Make request to News API
    const response = await fetch(newsApiUrl.toString());
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`News API error: ${response.status} - ${errorText}`);
    }

    const data: NewsApiResponse = await response.json();
    
    if (data.status === 'error') {
      throw new Error(`News API error: ${data.message}`);
    }

    // Filter out removed articles and ensure quality
    const filteredArticles = (data.articles || [])
      .filter((article: any) => 
        article.title && 
        article.title !== '[Removed]' && 
        article.description && 
        article.description !== '[Removed]' &&
        article.url &&
        article.url !== '#'
      )
      .slice(0, parseInt(pageSize));

    return new Response(
      JSON.stringify({
        status: 'ok',
        totalResults: filteredArticles.length,
        articles: filteredArticles
      }),
      {
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );

  } catch (error) {
    console.error('News proxy error:', error);
    
    // Return demo data as fallback
    const demoArticles = [
      {
        title: 'Indian Markets Rally as Tech Stocks Lead the Charge',
        description: 'Technology stocks led the charge as Indian markets posted strong gains amid positive earnings reports and favorable economic indicators.',
        url: 'https://example.com/news/1',
        urlToImage: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date().toISOString(),
        source: { name: 'Financial Express' },
        author: 'Market Reporter',
      },
      {
        title: 'RBI Announces New Monetary Policy Framework',
        description: 'The Reserve Bank of India unveils new policy measures aimed at controlling inflation while supporting economic growth in the current fiscal year.',
        url: 'https://example.com/news/2',
        urlToImage: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Banking Correspondent',
      },
      {
        title: 'Digital Currency Regulations: New Framework Announced',
        description: 'Government announces comprehensive framework for digital currency regulation, bringing much-needed clarity to the cryptocurrency ecosystem.',
        url: 'https://example.com/news/3',
        urlToImage: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Policy Reporter',
      },
      {
        title: 'Auto Sector Reports Record Quarterly Growth',
        description: 'Major automobile manufacturers report exceptional quarterly results driven by increased consumer demand and strong export performance.',
        url: 'https://example.com/news/4',
        urlToImage: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Auto Reporter',
      },
      {
        title: 'Government Launches Major Infrastructure Development Program',
        description: 'New infrastructure development initiative announced with focus on smart cities, digital connectivity, and sustainable transportation.',
        url: 'https://example.com/news/5',
        urlToImage: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Infrastructure Correspondent',
      },
      {
        title: 'Banking Sector Shows Strong Q4 Performance',
        description: 'Major banks report robust quarterly results with improved asset quality, higher net interest margins, and reduced NPAs.',
        url: 'https://example.com/news/6',
        urlToImage: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
        publishedAt: new Date(Date.now() - 18000000).toISOString(),
        source: { name: 'Financial Express' },
        author: 'Banking Reporter',
      }
    ];

    return new Response(
      JSON.stringify({
        status: 'ok',
        totalResults: demoArticles.length,
        articles: demoArticles,
        fallback: true,
        error: error.message
      }),
      {
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );
  }
});