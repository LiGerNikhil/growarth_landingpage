import { Calendar, Clock, User, Share2, Home } from 'lucide-react';
import { getBlogBySlug, getBlogsByCategory, blogCategories } from '../../data/blogData';

interface BlogDetailPageProps {
  slug: string;
  openBlogDetail: (slug: string) => void;
  openLoanForm: () => void;
}

export default function BlogDetailPage({ slug, openBlogDetail, openLoanForm }: BlogDetailPageProps) {
  
  const blog = getBlogBySlug(slug);
  
  if (!blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Blog Not Found</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">The blog post you're looking for doesn't exist.</p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm sm:text-base"
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );
  }

  const relatedBlogs = getBlogsByCategory(blog.category)
    .filter(b => b.id !== blog.id)
    .slice(0, 3);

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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.excerpt,
        url: window.location.href,
      });
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6 mt-6 sm:mt-8">{line.slice(2)}</h1>;
      } else if (line.startsWith('## ')) {
        return <h2 key={index} className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-3 sm:mb-4 mt-5 sm:mt-6">{line.slice(3)}</h2>;
      } else if (line.startsWith('### ')) {
        return <h3 key={index} className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 mt-4 sm:mt-5">{line.slice(4)}</h3>;
      } else if (line.startsWith('#### ')) {
        return <h4 key={index} className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-800 mb-2 mt-3 sm:mt-4">{line.slice(5)}</h4>;
      } else if (line.startsWith('- ')) {
        return <li key={index} className="text-xs sm:text-sm md:text-base text-gray-600 mb-1 sm:mb-2 ml-4 sm:ml-6 list-disc">{line.slice(2)}</li>;
      } else if (line.startsWith('1. ')) {
        return <li key={index} className="text-xs sm:text-sm md:text-base text-gray-600 mb-1 sm:mb-2 ml-4 sm:ml-6 list-decimal">{line.slice(3)}</li>;
      } else if (line.startsWith('```')) {
        return null; // Skip code blocks for now
      } else if (line.trim() === '') {
        return <br key={index} />;
      } else {
        return <p key={index} className="text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">{line}</p>;
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white pt-16 sm:pt-20">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-400 via-blue-500 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-12 sm:py-16">
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <div className="flex-1"></div>
            
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => window.location.href = '/'}
                className="flex items-center gap-1 sm:gap-2 text-white/90 hover:text-white transition-colors bg-white/10 hover:bg-white/20 px-2 sm:px-4 py-2 rounded-lg backdrop-blur-sm text-sm sm:text-base"
              >
                <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Back to Main Site</span>
                <span className="sm:hidden">Home</span>
              </button>
              <button
                onClick={handleShare}
                className="p-1.5 sm:p-2 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
          
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">{blog.title}</h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-4xl mx-auto px-4">
              {blog.excerpt}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-4xl mx-auto px-3 sm:px-4 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Blog Meta */}
        <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 border border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                <span className="text-sm sm:text-base lg:text-xl">{getCategoryIcon(blog.category)}</span>
              </div>
              <div>
                <span className="inline-block px-2 sm:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium mb-1">
                  {getCategoryName(blog.category)}
                </span>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{formatDate(blog.publishDate)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Blog Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12 border border-gray-200">
          <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
            {renderContent(blog.content)}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white text-center mb-12 sm:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
            Ready to Apply for a Loan?
          </h2>
          <p className="text-blue-100 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
            Get expert guidance and competitive rates for your financial needs. Our loan specialists are here to help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button 
              onClick={openLoanForm}
              className="bg-white text-blue-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Apply Now
            </button>
            <button 
              onClick={() => window.location.href = '/blog'}
              className="bg-transparent border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors text-sm sm:text-base"
            >
              Back to All Blogs
            </button>
          </div>
        </div>

        {/* Related Blogs */}
        {relatedBlogs.length > 0 && (
          <div className="mt-12 sm:mt-16">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8">Related Blogs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {relatedBlogs.map((relatedBlog) => (
                <div
                  key={relatedBlog.id}
                  onClick={() => openBlogDetail(relatedBlog.slug)}
                  className="group cursor-pointer bg-white/60 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-sm sm:text-base lg:text-xl">{getCategoryIcon(relatedBlog.category)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 mb-1 sm:mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        {relatedBlog.title}
                      </h4>
                      <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span className="hidden sm:inline">{formatDate(relatedBlog.publishDate)}</span>
                          <span className="sm:hidden">{new Date(relatedBlog.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{relatedBlog.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back to Top */}
        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-400 via-blue-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm sm:text-base"
          >
            <Home className="w-4 h-4" />
            Back to Top
          </button>
        </div>
      </div>
    </div>
  );
}
