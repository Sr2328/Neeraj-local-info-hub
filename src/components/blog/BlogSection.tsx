import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { BlogCard } from '../content/BlogCard';
import { BlogDetail } from './BlogDetail';
import { BlogCMS } from './BlogCMS';
import { ContentSection } from '../sections/ContentSection';
import { useBlogs } from '../../hooks/useSupabaseData';
import { Blog } from '../../types';

export const BlogSection: React.FC = () => {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [showCMS, setShowCMS] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const { blogs, loading, error } = useBlogs(selectedCategory || undefined, 20);

  const categories = [
    'all',
    'general',
    'business',
    'technology',
    'finance',
    'markets',
    'money',
    'auto',
    'health',
    'education',
    'government',
  ];

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBlogCreated = (_newBlog: Blog) => {
    // Refresh the blogs list by updating the component
    window.location.reload();
  };

  if (selectedBlog) {
    return (
      <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlog(null)} />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Blogs by Neeraj – Info Hub
              </h1>
              <p className="text-xl opacity-90">
                Insights, Analysis, and Expert Commentary
              </p>
            </div>
            <button
              onClick={() => setShowCMS(true)}
              className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
            >
              <Plus size={20} />
              <span>New Blog</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blogs..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter size={16} className="text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(
                    e.target.value === 'all' ? '' : e.target.value
                  )
                }
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat === 'all' ? '' : cat}>
                    {cat === 'all'
                      ? 'All Categories'
                      : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ContentSection
          title={`${filteredBlogs.length} Blog${
            filteredBlogs.length !== 1 ? 's' : ''
          } Found`}
          loading={loading}
          error={error}
        >
          {filteredBlogs.length > 0
            ? filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  onClick={() => setSelectedBlog(blog)}
                />
              ))
            : !loading && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-600 text-lg">
                    {searchQuery || selectedCategory
                      ? 'No blogs found matching your criteria.'
                      : 'No blogs available. Create your first blog post!'}
                  </p>
                  {!searchQuery && !selectedCategory && (
                    <button
                      onClick={() => setShowCMS(true)}
                      className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Create First Blog
                    </button>
                  )}
                </div>
              )}
        </ContentSection>
      </main>

      {/* CMS Modal */}
      <BlogCMS
        isOpen={showCMS}
        onClose={() => setShowCMS(false)}
        onBlogCreated={handleBlogCreated}
      />
    </div>
  );
};
