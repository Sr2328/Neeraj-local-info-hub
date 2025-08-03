import React from 'react';
import { FileText, Calendar, Download, Users } from 'lucide-react';
import { Scheme } from '../../types';

interface SchemeCardProps {
  scheme: Scheme;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({ scheme }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  const handleDownload = () => {
    if (scheme.document_link) {
      window.open(scheme.document_link, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden">
      <div className="relative h-48 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <FileText size={48} className="text-green-600" />
        <div className="absolute top-3 left-3">
          <span className="bg-orange-600 text-white px-2 py-1 rounded text-xs font-semibold uppercase">
            {scheme.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors mb-2">
          {scheme.title}
        </h3>
        <div className="flex items-center space-x-1 mb-2">
          <Users size={12} className="text-gray-500" />
          <p className="text-xs text-gray-600 line-clamp-1">{scheme.target_audience}</p>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <button
            onClick={handleDownload}
            disabled={!scheme.document_link}
            className={`px-3 py-1 rounded text-xs transition-colors flex items-center space-x-1 ${
              scheme.document_link
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Download size={12} />
            <span>{scheme.document_link ? 'PDF' : 'Soon'}</span>
          </button>
          <div className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>{formatDate(scheme.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};