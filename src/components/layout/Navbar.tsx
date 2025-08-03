import React, { useState } from 'react';
import { Menu, Search, X, ChevronDown } from 'lucide-react';
import { Category } from '../../types';
import { useNews } from '../../hooks/useNews';
import { NewsCard } from '../news/NewsCard';

interface NavbarProps {
  onSearch: (query: string) => void;
  onCategorySelect: (category: string) => void;
  onNavigation?: (view: 'home' | 'blogs') => void;
}

const categories: Category[] = [
  { name: 'BUSINESS', slug: 'business' },
  { name: 'MARKETS', slug: 'markets' },
  { name: 'MONEY', slug: 'money' },
  { name: 'NEWS', slug: 'general' },
  { name: 'TECHNOLOGY', slug: 'technology' },
  { name: 'AUTO', slug: 'auto' },
  { name: 'HEALTH', slug: 'health' },
  { name: 'SPORTS', slug: 'sports' },
  { name: 'ENTERTAINMENT', slug: 'entertainment' },
  { name: 'SCIENCE', slug: 'science' }
];

export const Navbar: React.FC<NavbarProps> = ({ onSearch, onCategorySelect, onNavigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(null);

  // Get news for hovered category
  const { news: categoryNews, loading } = useNews(hoveredCategory || undefined);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleCategoryHover = (categorySlug: string) => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
    }
    setHoveredCategory(categorySlug);
  };

  const handleCategoryLeave = () => {
    const timeout = setTimeout(() => {
      setHoveredCategory(null);
    }, 300);
    setDropdownTimeout(timeout);
  };

  const handleDropdownEnter = () => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
    }
  };

  const handleDropdownLeave = () => {
    setHoveredCategory(null);
  };

  return (
    <nav className="bg-white border-b-2 border-red-600 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onNavigation?.('home')}>
            <h1 className="text-2xl font-bold text-blue-900">
              Neeraj <span className="text-red-600">Infohub</span>
            </h1>
          </div>

          {/* Desktop Categories */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => onNavigation?.('blogs')}
              className="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors duration-200 relative group py-2 px-2"
            >
              BLOGS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            {categories.map((category) => (
              <div
                key={category.slug}
                className="relative"
                onMouseEnter={() => handleCategoryHover(category.slug)}
                onMouseLeave={handleCategoryLeave}
              >
                <button
                  onClick={() => onCategorySelect(category.slug)}
                  className="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors duration-200 relative group py-2 px-2"
                >
                  {category.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
                </button>

                {/* Dropdown Content */}
                {hoveredCategory === category.slug && (
                  <div
                    className="absolute top-full left-0 mt-1 w-96 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <div className="mb-3">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 capitalize">
                        {category.name} News
                      </h3>
                      <div className="h-0.5 w-12 bg-red-600 rounded"></div>
                    </div>
                    
                    {loading ? (
                      <div className="space-y-3">
                        {[...Array(3)].map((_, index) => (
                          <div key={index} className="animate-pulse">
                            <div className="flex space-x-3">
                              <div className="w-16 h-12 bg-gray-200 rounded"></div>
                              <div className="flex-1 space-y-2">
                                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-80 overflow-y-auto">
                        {categoryNews.slice(0, 4).map((article, index) => (
                          <div key={index} className="border-b border-gray-100 last:border-b-0 pb-3 last:pb-0">
                            <div 
                              onClick={() => article.url !== '#' && window.open(article.url, '_blank')}
                              className="flex space-x-3 cursor-pointer group hover:bg-gray-50 p-2 rounded transition-colors"
                            >
                              <img
                                src={article.urlToImage || 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=200'}
                                alt={article.title}
                                className="w-16 h-12 object-cover rounded flex-shrink-0"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/97050/pexels-photo-97050.jpeg?auto=compress&cs=tinysrgb&w=200';
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors">
                                  {article.title}
                                </h4>
                                <div className="flex items-center mt-1 text-xs text-gray-500">
                                  <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded mr-2">
                                    {article.source.name}
                                  </span>
                                  <span>
                                    {new Date(article.publishedAt).toLocaleDateString('en-IN', {
                                      month: 'short',
                                      day: 'numeric'
                                    })}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {categoryNews.length === 0 && (
                          <div className="text-center py-4 text-gray-500">
                            <p className="text-sm">No news available for this category</p>
                          </div>
                        )}
                        
                        {categoryNews.length > 0 && (
                          <div className="pt-3 border-t border-gray-100">
                            <button
                              onClick={() => {
                                onCategorySelect(category.slug);
                                setHoveredCategory(null);
                              }}
                              className="w-full text-center text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
                            >
                              View All {category.name} News →
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center space-x-2">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search news..."
                  className="px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-red-600 text-white rounded-r-md hover:bg-red-700 transition-colors"
                >
                  <Search size={20} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                <Search size={24} />
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <button
              onClick={() => {
                onNavigation?.('blogs');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-sm font-semibold text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded-md transition-colors mb-2"
            >
              BLOGS
            </button>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <button
                  key={category.slug}
                  onClick={() => {
                    onCategorySelect(category.slug);
                    setIsMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 text-sm font-semibold text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded-md transition-colors"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};