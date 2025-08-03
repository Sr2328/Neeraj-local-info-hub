import React from 'react';
import { ChevronRight, Loader2 } from 'lucide-react';

interface ContentSectionProps {
  title: string;
  children: React.ReactNode;
  loading?: boolean;
  error?: string | null;
  viewAllLink?: string | (() => void);
  className?: string;
}

export const ContentSection: React.FC<ContentSectionProps> = ({
  title,
  children,
  loading = false,
  error = null,
  viewAllLink,
  className = ''
}) => {
  const handleViewAll = () => {
    if (typeof viewAllLink === 'function') {
      viewAllLink();
    } else if (typeof viewAllLink === 'string') {
      // Handle string URLs if needed
      console.log('Navigate to:', viewAllLink);
    }
  };

  return (
    <section className={`mb-12 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <div className="h-1 w-16 bg-red-600 rounded"></div>
        </div>
        {viewAllLink && (
          <button 
            onClick={handleViewAll}
            className="flex items-center space-x-1 text-red-600 hover:text-red-700 font-semibold transition-colors"
          >
            <span>View All</span>
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 size={32} className="animate-spin text-red-600" />
          <span className="ml-3 text-gray-600">Loading content...</span>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600 font-semibold mb-2">Failed to load content</p>
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {children}
        </div>
      )}
    </section>
  );
};