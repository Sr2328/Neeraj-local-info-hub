import React from 'react';

interface SkeletonLoaderProps {
  className?: string;
  type?: 'card' | 'text' | 'avatar' | 'image';
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ 
  className = '', 
  type = 'card' 
}) => {
  const baseClasses = 'animate-pulse bg-gray-200 rounded';
  
  const typeClasses = {
    card: 'h-48 w-full',
    text: 'h-4 w-3/4',
    avatar: 'h-10 w-10 rounded-full',
    image: 'h-32 w-full'
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]} ${className}`}>
      {type === 'card' && (
        <div className="p-4 space-y-3">
          <div className="h-4 bg-gray-300 rounded w-1/4"></div>
          <div className="h-3 bg-gray-300 rounded w-3/4"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
      )}
    </div>
  );
};

export const NewsCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="h-48 bg-gray-200"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
    </div>
  </div>
);

export const BlogCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="h-40 bg-gray-200"></div>
    <div className="p-4 space-y-2">
      <div className="h-3 bg-gray-200 rounded w-1/4"></div>
      <div className="h-4 bg-gray-300 rounded w-4/5"></div>
      <div className="h-3 bg-gray-300 rounded w-3/5"></div>
    </div>
  </div>
);