import { useState, useEffect } from 'react';
import { supabaseService } from '../services/supabaseService';
import { Blog, Video, Tool, Scheme } from '../types';

export const useBlogs = (category?: string, limit = 10) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const data = await supabaseService.getBlogs(category, limit);
        setBlogs(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch blogs');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [category, limit]);

  return { blogs, loading, error };
};

export const useVideos = (category?: string, limit = 10) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const data = await supabaseService.getVideos(category, limit);
        setVideos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch videos');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [category, limit]);

  return { videos, loading, error };
};

export const useTools = (category?: string, limit = 10) => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        setLoading(true);
        const data = await supabaseService.getTools(category, limit);
        setTools(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch tools');
      } finally {
        setLoading(false);
      }
    };

    fetchTools();
  }, [category, limit]);

  return { tools, loading, error };
};

export const useSchemes = (category?: string, limit = 10) => {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        const data = await supabaseService.getSchemes(category, limit);
        setSchemes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch schemes');
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, [category, limit]);

  return { schemes, loading, error };
};