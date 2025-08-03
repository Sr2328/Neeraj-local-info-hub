import { supabase } from '../lib/supabase';
import { Blog, Video, Tool, Scheme } from '../types';

export class SupabaseService {
  // Blogs
  async getBlogs(category?: string, limit = 10): Promise<Blog[]> {
    let query = supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  async getBlogBySlug(slug: string): Promise<Blog | null> {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;
    return data;
  }

  async createBlog(blog: Omit<Blog, 'id' | 'created_at'>): Promise<Blog> {
    const { data, error } = await supabase
      .from('blogs')
      .insert([blog])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async incrementBlogViews(blogId: string, userId?: string): Promise<void> {
    const { error } = await supabase.rpc('increment_blog_views', {
      blog_id: blogId,
      user_identifier: userId || null
    });

    if (error) throw error;
  }

  async toggleBlogLike(blogId: string, userId: string): Promise<boolean> {
    const { data, error } = await supabase.rpc('toggle_blog_like', {
      blog_id: blogId,
      user_identifier: userId
    });

    if (error) throw error;
    return data;
  }

  // Videos
  async getVideos(category?: string, limit = 10): Promise<Video[]> {
    let query = supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  async createVideo(video: Omit<Video, 'id' | 'created_at'>): Promise<Video> {
    const { data, error } = await supabase
      .from('videos')
      .insert([video])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Tools
  async getTools(category?: string, limit = 10): Promise<Tool[]> {
    let query = supabase
      .from('tools')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  async createTool(tool: Omit<Tool, 'id' | 'created_at'>): Promise<Tool> {
    const { data, error } = await supabase
      .from('tools')
      .insert([tool])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Schemes
  async getSchemes(category?: string, limit = 10): Promise<Scheme[]> {
    let query = supabase
      .from('schemes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  async createScheme(scheme: Omit<Scheme, 'id' | 'created_at'>): Promise<Scheme> {
    const { data, error } = await supabase
      .from('schemes')
      .insert([scheme])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Search
  async searchContent(query: string): Promise<{
    blogs: Blog[];
    videos: Video[];
    tools: Tool[];
    schemes: Scheme[];
  }> {
    const [blogs, videos, tools, schemes] = await Promise.all([
      this.searchBlogs(query),
      this.searchVideos(query),
      this.searchTools(query),
      this.searchSchemes(query)
    ]);

    return { blogs, videos, tools, schemes };
  }

  private async searchBlogs(query: string): Promise<Blog[]> {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) throw error;
    return data || [];
  }

  private async searchVideos(query: string): Promise<Video[]> {
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .ilike('title', `%${query}%`)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) throw error;
    return data || [];
  }

  private async searchTools(query: string): Promise<Tool[]> {
    const { data, error } = await supabase
      .from('tools')
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) throw error;
    return data || [];
  }

  private async searchSchemes(query: string): Promise<Scheme[]> {
    const { data, error } = await supabase
      .from('schemes')
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) throw error;
    return data || [];
  }
}

export const supabaseService = new SupabaseService();