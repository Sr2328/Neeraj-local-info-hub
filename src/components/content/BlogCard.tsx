import React from 'react';
import { Calendar, User, Heart, Eye } from 'lucide-react';
import { Blog } from '../../types';

interface BlogCardProps {
  blog: Blog;
  onClick?: () => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog, onClick }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden transform hover:scale-105"
    >
      <div className="relative h-48">
        <img
          src={blog.image_url || 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={blog.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-3 left-3">
          <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold uppercase">
            {blog.category}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex space-x-2">
          <div className="bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
            <Heart size={10} />
            <span>{blog.likes || 0}</span>
          </div>
          <div className="bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
            <Eye size={10} />
            <span>{blog.views || 0}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
          {blog.title}
        </h3>
        <p className="text-xs text-gray-600 line-clamp-2 mb-3">
          {blog.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <User size={12} />
            <span>{blog.author}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>{formatDate(blog.published_date || blog.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};