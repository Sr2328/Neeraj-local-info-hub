import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { TopHeadlines } from './components/news/TopHeadlines';
import { ContentSection } from './components/sections/ContentSection';
import { NewsCard } from './components/news/NewsCard';
import { BlogCard } from './components/content/BlogCard';
import { BlogSection } from './components/blog/BlogSection';
import { VideoCard } from './components/content/VideoCard';
import { ToolCard } from './components/content/ToolCard';
import { SchemeCard } from './components/content/SchemeCard';
import {
  NewsCardSkeleton,
  BlogCardSkeleton,
} from './components/ui/SkeletonLoader';
import { useNews } from './hooks/useNews';
import {
  useBlogs,
  useVideos,
  useTools,
  useSchemes,
} from './hooks/useSupabaseData';
import { supabaseService } from './services/supabaseService';
import { TrendingUp, Clock } from 'lucide-react';
import { BlogCMS } from './components/blog/BlogCMS.tsx';
import { Blog } from './types/index.ts';

// ... (your imports remain the same)

function App() {
  const [showHeadlines, setShowHeadlines] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'blogs'>('home');

  // ✅ Fix: Add this state
  const [showCMS, setShowCMS] = useState(false);

  // ✅ Fix: Define this function
  const handleBlogCreated = () => {
    setShowCMS(false);
    // optionally refresh blog list or show a toast
  };

  // Hooks for data fetching
  const {
    news: businessNews,
    loading: newsLoading,
    error: newsError,
  } = useNews('business');
  const {
    blogs,
    loading: blogsLoading,
    error: blogsError,
  } = useBlogs(undefined, 6);
  const {
    videos,
    loading: videosLoading,
    error: videosError,
  } = useVideos(undefined, 6);
  const {
    tools,
    loading: toolsLoading,
    error: toolsError,
  } = useTools(undefined, 6);
  const {
    schemes,
    loading: schemesLoading,
    error: schemesError,
  } = useSchemes(undefined, 6);

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    setIsSearching(true);
    setCurrentView('home');
    try {
      const results = await supabaseService.searchContent(query);
      setSearchResults(results);
      setSelectedCategory('');
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSearchResults(null);
    setCurrentView('home');
  };

  const handleNavigation = (view: 'home' | 'blogs') => {
    setCurrentView(view);
    setSearchResults(null);
    setSelectedCategory('');
  };

  useEffect(() => {
    const hasSeenHeadlines = localStorage.getItem('hasSeenHeadlines');
    if (!hasSeenHeadlines) {
      setShowHeadlines(true);
      localStorage.setItem('hasSeenHeadlines', 'true');
    } else {
      setShowHeadlines(false);
    }
  }, []);

  const renderSkeletons = (count: number, type: 'news' | 'blog' = 'blog') => {
    return [...Array(count)].map((_, index) =>
      type === 'news' ? (
        <NewsCardSkeleton key={index} />
      ) : (
        <BlogCardSkeleton key={index} />
      )
    );
  };

  if (currentView === 'blogs') {
    return <BlogSection />;
  }

  if (searchResults) {
    function setSelectedBlog(blog: any): void {
      throw new Error('Function not implemented.');
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar
          onSearch={handleSearch}
          onCategorySelect={handleCategorySelect}
          onNavigation={handleNavigation}
        />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Search Results
            </h1>
            <button
              onClick={() => setSearchResults(null)}
              className="text-red-600 hover:text-red-700 font-semibold"
            >
              ← Back to Home
            </button>
          </div>

          {searchResults.blogs.length > 0 && (
            <ContentSection title="Blogs" className="mb-8">
              {searchResults.blogs.map((blog: any) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  onClick={() => setSelectedBlog(blog)}
                />
              ))}
            </ContentSection>
          )}

          {searchResults.videos.length > 0 && (
            <ContentSection title="Videos" className="mb-8">
              {searchResults.videos.map((video: any) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </ContentSection>
          )}

          {searchResults.tools.length > 0 && (
            <ContentSection title="Tools" className="mb-8">
              {searchResults.tools.map((tool: any) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </ContentSection>
          )}

          {searchResults.schemes.length > 0 && (
            <ContentSection title="Schemes" className="mb-8">
              {searchResults.schemes.map((scheme: any) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </ContentSection>
          )}

          {Object.values(searchResults).every(
            (arr: any) => arr.length === 0
          ) && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No results found for your search.
              </p>
            </div>
          )}
        </main>
        <Footer />
      </div>
    );
  }

  function setSelectedBlog(blog: Blog): void {
    throw new Error('Function not implemented.');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        onSearch={handleSearch}
        onCategorySelect={handleCategorySelect}
        onNavigation={handleNavigation}
      />

      <TopHeadlines
        isOpen={showHeadlines}
        onClose={() => setShowHeadlines(false)}
      />

      <div className="bg-gradient-to-r from-blue-900 to-red-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Neeraj Info Hub</h1>
              <p className="text-xl opacity-90">
                Your Gateway to Knowledge and Intelligence
              </p>
            </div>
            <button
              onClick={() => setShowHeadlines(true)}
              className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
            >
              <TrendingUp size={20} />
              <span>Today's Headlines</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-600 text-white p-3 rounded-lg mb-8 overflow-hidden">
          <div className="flex items-center">
            <div className="bg-white text-red-600 px-3 py-1 rounded font-bold text-sm mr-4 flex items-center space-x-1">
              <Clock size={14} />
              <span>LIVE</span>
            </div>
            <div className="animate-pulse">
              <span className="text-sm">
                Markets are showing strong momentum • RBI policy announcement
                expected • Tech stocks surge continues
              </span>
            </div>
          </div>
        </div>

        <ContentSection
          title="Business News"
          loading={newsLoading}
          error={newsError}
          viewAllLink="/business"
        >
          {newsLoading
            ? renderSkeletons(12, 'news')
            : businessNews
                .slice(0, 12)
                .map((article, index) => (
                  <NewsCard key={index} article={article} />
                ))}
        </ContentSection>

        <ContentSection
          title="Blogs by Neeraj – Info Hub"
          loading={blogsLoading}
          error={blogsError}
          viewAllLink={() => setCurrentView('blogs')}
        >
          {blogsLoading ? (
            renderSkeletons(12)
          ) : blogs.length > 0 ? (
            blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onClick={() => setSelectedBlog(blog)}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-600">
                No blogs available. Content will be added soon.
              </p>
              <button
                onClick={() => setShowCMS(true)}
                className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Create First Blog
              </button>
            </div>
          )}
        </ContentSection>

        <ContentSection
          title="Featured Videos"
          loading={videosLoading}
          error={videosError}
          viewAllLink="/videos"
        >
          {videosLoading ? (
            renderSkeletons(12)
          ) : videos.length > 0 ? (
            videos.map((video) => <VideoCard key={video.id} video={video} />)
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-600">
                No videos available. Content will be added soon.
              </p>
            </div>
          )}
        </ContentSection>

        <ContentSection
          title="Financial Tools"
          loading={toolsLoading}
          error={toolsError}
          viewAllLink="/tools"
        >
          {toolsLoading ? (
            renderSkeletons(12)
          ) : tools.length > 0 ? (
            tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-600">
                No tools available. Content will be added soon.
              </p>
            </div>
          )}
        </ContentSection>

        <ContentSection
          title="Government Schemes"
          loading={schemesLoading}
          error={schemesError}
          viewAllLink="/schemes"
        >
          {schemesLoading ? (
            renderSkeletons(12)
          ) : schemes.length > 0 ? (
            schemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-600">
                No schemes available. Content will be added soon.
              </p>
            </div>
          )}
        </ContentSection>
      </main>

      <Footer />

      {/* Blog CMS Modal */}
      <BlogCMS
        isOpen={showCMS}
        onClose={() => setShowCMS(false)}
        onBlogCreated={handleBlogCreated}
      />
    </div>
  );
}

export default App;
