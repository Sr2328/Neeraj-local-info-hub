import React from 'react';
import { Play, Calendar } from 'lucide-react';
import { Video } from '../../types';

interface VideoCardProps {
  video: Video;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  const handleWatch = () => {
    window.open(video.youtube_link, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden">
      <div className="relative h-48">
        <img
          src={video.thumbnail || 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={video.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleWatch}
            className="bg-red-600 text-white p-4 rounded-full hover:bg-red-700 transition-colors transform hover:scale-110"
          >
            <Play size={24} fill="currentColor" />
          </button>
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold uppercase">
            {video.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-3">
          {video.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <button
            onClick={handleWatch}
            className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition-colors flex items-center space-x-1"
          >
            <Play size={12} />
            <span>Watch</span>
          </button>
          <div className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>{formatDate(video.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};