import React, { useState, useEffect } from 'react';
import { Calendar, User, Heart, Eye, ArrowLeft, Share2 } from 'lucide-react';
import { Blog } from '../../types';
import { supabaseService } from '../../services/supabaseService';

interface BlogDetailProps {
  blog: Blog;
  onBack: () => void;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({ blog, onBack }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(blog.likes || 0);
  const [viewsCount, setViewsCount] = useState(blog.views || 0);

  useEffect(() => {
    // Increment views when blog is opened
    const incrementViews = async () => {
      try {
        await supabaseService.incrementBlogViews(blog.id);
        setViewsCount(prev => prev + 1);
      } catch (error) {
        console.error('Error incrementing views:', error);
      }
    };

    incrementViews();
  }, [blog.id]);

  const handleLike = async () => {
    try {
      const userId = localStorage.getItem('userId') || 'anonymous-' + Date.now();
      localStorage.setItem('userId', userId);
      
      const liked = await supabaseService.toggleBlogLike(blog.id, userId);
      setIsLiked(liked);
      setLikesCount(prev => liked ? prev + 1 : prev - 1);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Blogs</span>
          </button>
        </div>
      </div>

      {/* Blog Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Banner Image */}
        <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-8">
          <img
            src={blog.image_url || 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=1200'}
            alt={blog.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=1200';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold uppercase">
              {blog.category}
            </span>
          </div>
        </div>

        {/* Blog Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {blog.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center space-x-2">
                <User size={16} />
                <span className="font-medium">{blog.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={16} />
                <span>{formatDate(blog.published_date || blog.created_at)}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Eye size={16} />
                <span>{viewsCount} views</span>
              </div>
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
                  isLiked 
                    ? 'bg-red-100 text-red-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600'
                }`}
              >
                <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
                <span>{likesCount}</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                <Share2 size={16} />
                <span>Share</span>
              </button>
            </div>
          </div>

          {blog.description && (
            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-purple-600 pl-4 italic">
              {blog.description}
            </p>
          )}
        </header>

        {/* Blog Content */}
        <div className="prose prose-lg max-w-none">
          <div 
            className="text-gray-800 leading-relaxed"
            style={{ 
              lineHeight: '1.8',
              fontSize: '1.1rem'
            }}
          >
            {blog.content ? (
              blog.content.split('\n').map((paragraph, index) => (
                paragraph.trim() ? (
                  <p key={index} className="mb-6 text-justify">
                    {paragraph.trim()}
                  </p>
                ) : (
                  <div key={index} className="mb-4"></div>
                )
              ))
            ) : (
              <p className="text-gray-600 italic">No content available for this blog post.</p>
            )}
          </div>
        </div>

        {/* Blog Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {blog.author.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{blog.author}</p>
                <p className="text-sm text-gray-600">Content Creator at Neeraj Info Hub</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Eye size={14} />
                <span>{viewsCount} views</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart size={14} />
                <span>{likesCount} likes</span>
              </div>
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
};