export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    name: string;
  };
  author?: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  image_url: string;
  category: string;
  author: string;
  created_at: string;
  likes: number;
  views: number;
  published_date: string;
  is_published: boolean;
}

export interface Video {
  id: string;
  title: string;
  youtube_link: string;
  thumbnail: string;
  category: string;
  created_at: string;
}

export interface Tool {
  id: string;
  title: string;
  url: string;
  description: string;
  category: string;
  icon: string;
  created_at: string;
}

export interface Scheme {
  id: string;
  title: string;
  description: string;
  target_audience: string;
  document_link: string;
  category: string;
  created_at: string;
}

export interface Category {
  name: string;
  slug: string;
  active?: boolean;
}