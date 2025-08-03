import React from 'react';
import { ExternalLink, Calendar, PenTool as ToolIcon } from 'lucide-react';
import { Tool } from '../../types';

interface ToolCardProps {
  tool: Tool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  const handleExplore = () => {
    window.open(tool.url, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden">
      <div className="relative h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <ToolIcon size={48} className="text-blue-600" />
        <div className="absolute top-3 left-3">
          <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold uppercase">
            {tool.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
          {tool.title}
        </h3>
        <p className="text-xs text-gray-600 line-clamp-2 mb-3">
          {tool.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <button
            onClick={handleExplore}
            className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition-colors flex items-center space-x-1"
          >
            <ExternalLink size={12} />
            <span>Explore</span>
          </button>
          <div className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>{formatDate(tool.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};