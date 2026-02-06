import { useState, useMemo } from 'react';
import { Search, Calendar, Clock, User, ChevronRight, Filter, Home } from 'lucide-react';
import { blogPosts, blogCategories, getBlogsByCategory, getRecentBlogs } from '../../data/blogData';

interface BlogListPageProps {
  openBlogDetail: (slug: string) => void;
  setCurrentPage: (page: string) => void;
}

export default function BlogListPage({ openBlogDetail, setCurrentPage }: BlogListPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredBlogs = useMemo(() => {
    let filtered = blogPosts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = getBlogsByCategory(selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.tags.some(tag => tag.toLowerCase().includes(query)) ||
        blog.category.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
  }, [selectedCategory, searchQuery]);

  const recentBlogs = getRecentBlogs(3);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getCategoryName = (categoryId: string) => {
    const category = blogCategories.find(cat => cat.id === categoryId);
    return category ? category.name : categoryId;
  };

  const getCategoryIcon = (categoryId: string) => {
    const category = blogCategories.find(cat => cat.id === categoryId);
    return category ? category.icon : '📝';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white pt-16 sm:pt-20">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-400 via-blue-500 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-12 sm:py-16">
          <div className="flex justify-end mb-8 sm:mb-12">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-1 sm:gap-2 text-white/90 hover:text-white transition-colors bg-white/10 hover:bg-white/20 px-2 sm:px-4 py-2 rounded-lg backdrop-blur-sm text-sm sm:text-base"
            >
              <Home className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Back to Main Site</span>
              <span className="sm:hidden">Home</span>
            </button>
          </div>
          
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Financial Blog</h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-3xl mx-auto px-4">
              Expert insights, tips, and guides on all types of loans to help you make informed financial decisions
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Search and Filter Section */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col gap-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 rounded-lg sm:rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 bg-white/80 backdrop-blur-sm text-sm sm:text-base"
              />
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white rounded-lg sm:rounded-xl border border-gray-200 hover:border-blue-500 transition-colors text-sm sm:text-base"
            >
              <Filter className="w-4 h-4 sm:w-5 sm:h-5" />
              Filters
            </button>
          </div>

          {/* Category Filter */}
          <div className={`${isFilterOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Categories</h3>
              <div className="flex flex-wrap gap-1 sm:gap-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Categories
                </button>
                {blogCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-300 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span className="text-xs sm:text-sm">{category.icon}</span>
                    <span className="hidden sm:inline">{category.name}</span>
                    <span className="sm:hidden">{category.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 sm:mb-8">
          <p className="text-sm sm:text-base text-gray-600">
            Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? 'blog' : 'blogs'}
            {selectedCategory !== 'all' && ` in ${getCategoryName(selectedCategory)}`}
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                onClick={() => openBlogDetail(blog.slug)}
                className="group cursor-pointer bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl lg:rounded-2xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg sm:hover:shadow-xl overflow-hidden"
              >
                {/* Blog Image Placeholder */}
                <div className="h-32 sm:h-40 lg:h-48 bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl sm:text-4xl lg:text-6xl opacity-20">{getCategoryIcon(blog.category)}</span>
                  </div>
                  <div className="absolute top-2 sm:top-4 left-2 sm:left-4">
                    <span className="px-2 sm:px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                      {getCategoryName(blog.category)}
                    </span>
                  </div>
                </div>

                {/* Blog Content */}
                <div className="p-3 sm:p-4 lg:p-6">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 sm:mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  {/* Blog Meta */}
                  <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">{blog.author}</span>
                      <span className="sm:hidden">{blog.author.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                    {blog.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-blue-50 text-blue-600 rounded text-xs"
                      >
                        {tag.length > 12 ? tag.substring(0, 12) + '...' : tag}
                      </span>
                    ))}
                  </div>

                  {/* Read More */}
                  <div className="flex items-center gap-1 sm:gap-2 text-blue-600 font-medium text-xs sm:text-sm group-hover:gap-2 sm:group-hover:gap-3 transition-all">
                    <span>Read More</span>
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 sm:py-12 lg:py-16">
            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Search className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-gray-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">No blogs found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-4">
              Try adjusting your search terms or browse different categories
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm sm:text-base"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Recent Blogs Sidebar */}
        {recentBlogs.length > 0 && (
          <div className="mt-12 sm:mt-16">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8">Recent Blogs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {recentBlogs.map((blog) => (
                <div
                  key={blog.id}
                  onClick={() => openBlogDetail(blog.slug)}
                  className="group cursor-pointer bg-white/60 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-sm sm:text-base lg:text-xl">{getCategoryIcon(blog.category)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 mb-1 sm:mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        {blog.title}
                      </h4>
                      <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span className="hidden sm:inline">{formatDate(blog.publishDate)}</span>
                          <span className="sm:hidden">{new Date(blog.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{blog.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
