import React from 'react';
import { ExternalLink, Clock, User } from 'lucide-react';
import { NewsArticle } from '../../types';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'default' | 'featured' | 'compact';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'default' }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleClick = () => {
    if (article.url && article.url !== '#') {
      window.open(article.url, '_blank');
    }
  };

  if (variant === 'compact') {
    return (
      <div 
        onClick={handleClick}
        className="flex space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer group"
      >
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-20 h-20 object-cover rounded-md flex-shrink-0"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=400';
            }}
          />
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors">
            {article.title}
          </h3>
          <div className="flex items-center space-x-2 mt-2 text-xs text-gray-500">
            <span className="bg-red-100 text-red-800 px-2 py-1 rounded">{article.source.name}</span>
            <Clock size={12} />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'featured') {
    return (
      <div 
        onClick={handleClick}
        className="relative bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer group transform hover:scale-105 transition-all duration-300"
      >
        <div className="relative h-64">
          <img
            src={article.urlToImage || 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={article.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=800';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute top-4 left-4">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Breaking
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h2 className="text-xl font-bold mb-2 line-clamp-2">{article.title}</h2>
            <p className="text-sm opacity-90 line-clamp-2">{article.description}</p>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <User size={14} />
              <span>{article.author || article.source.name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default card design - vertical layout
  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden"
    >
      <div className="relative h-48">
        <img
          src={article.urlToImage || 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={article.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-3 left-3">
          <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
            {article.source.name}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
          {article.title}
        </h3>
        <p className="text-xs text-gray-600 line-clamp-2 mb-3">
          {article.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <User size={12} />
            <span>{article.author || 'Staff'}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock size={12} />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};