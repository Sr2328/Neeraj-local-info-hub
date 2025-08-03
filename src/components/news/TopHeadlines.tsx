import React, { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';
import { NewsCard } from './NewsCard';
import { NewsCardSkeleton } from '../ui/SkeletonLoader';
import { useNews } from '../../hooks/useNews';

interface TopHeadlinesProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TopHeadlines: React.FC<TopHeadlinesProps> = ({ isOpen, onClose }) => {
  const { news, loading, error } = useNews();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
      <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-900 to-red-600 text-white">
          <div className="flex items-center space-x-3">
            <TrendingUp size={24} />
            <h2 className="text-2xl font-bold">Today's Top Headlines</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <NewsCardSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 text-lg mb-4">Failed to load headlines</p>
              <p className="text-gray-600">{error}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {news.length > 0 && (
                <div className="mb-8">
                  <NewsCard article={news[0]} variant="featured" />
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.slice(1, 7).map((article, index) => (
                  <NewsCard key={index} article={article} />
                ))}
              </div>
              
              {news.length > 7 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">More Headlines</h3>
                  {news.slice(7).map((article, index) => (
                    <NewsCard key={index + 7} article={article} variant="compact" />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};