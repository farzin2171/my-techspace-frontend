// BlogPage.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import type { PostMeta } from '../Api/Types';
import { fetchAllPosts } from '../Api/postApi';
import { Link } from 'react-router-dom';

interface PostCardProps {
  post: PostMeta;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const postUrl = `/post/${post.slug}`;
  
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <article className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      <Link to={postUrl} className="block h-full">
        <div className="p-6 lg:p-8">
          {/* Header with date and read time */}
          <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
            <time className="font-medium">{formatDate(post.date)}</time>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {post.readTimeMinutes} min read
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2">
            {post.title}
          </h2>

          {/* Summary */}
          {post.summary && (
            <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
              {post.summary}
            </p>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Read More Link */}
          <div className="flex items-center text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors">
            <span>Read article</span>
            <svg 
              className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>

        {/* Hover gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 to-indigo-50/0 group-hover:from-indigo-50/30 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
      </Link>
    </article>
  );
};

const BlogPage: React.FC = () => {
  // TanStack Query hook implementation
  const { 
    data: posts,      // The fetched array of PostMeta
    isLoading,    // True while the data is being fetched for the first time
    isError,      // True if the request fails
    error         // The error object if the request fails
  } = useQuery<PostMeta[], Error>({
    // Unique key for caching the list of all posts
    queryKey: ['blogPosts'], 
    // The asynchronous function that executes the fetch
    queryFn: fetchAllPosts,       
    // Data is considered fresh for 5 minutes before a background refetch is attempted
    staleTime: 1000 * 60 * 5, 
  });

  // --- 1. Handle Loading State ---
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-xl text-gray-600 font-medium">Loading the latest posts...</p>
        </div>
      </div>
    );
  }

  // --- 2. Handle Error State ---
  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-white rounded-xl shadow-lg p-8">
          <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Fetching Posts</h2>
          <p className="text-red-600 mb-4">{error?.message || 'An unknown error occurred'}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // --- 3. Handle Success State (posts is definitely an array of PostMeta[]) ---
  // Calculate total read time
  const totalReadTime = posts?.reduce((sum, post) => sum + (post.readTimeMinutes || 0), 0) || 0;
  const allTags = posts?.flatMap(post => post.tags || []) || [];
  const uniqueTags = Array.from(new Set(allTags));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Enhanced Header Section */}
        <header className="mb-12 lg:mb-16">
          {/* Main Header with Icon */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-6 transform hover:scale-105 transition-transform">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Tech Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover insights, tutorials, and stories from the world of .NET development, software architecture, and modern technology
            </p>
          </div>

          {/* Stats Cards */}
          {posts && posts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8">
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-3">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{posts.length}</div>
                <div className="text-sm text-gray-600">Articles Published</div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{totalReadTime}</div>
                <div className="text-sm text-gray-600">Minutes of Reading</div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{uniqueTags.length}</div>
                <div className="text-sm text-gray-600">Topics Covered</div>
              </div>
            </div>
          )}

          {/* Popular Tags */}
          {uniqueTags.length > 0 && (
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-700 mb-3">Popular Topics</p>
              <div className="flex flex-wrap justify-center gap-2">
                {uniqueTags.slice(0, 8).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors border border-indigo-200"
                  >
                    {tag}
                  </span>
                ))}
                {uniqueTags.length > 8 && (
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium text-gray-600">
                    +{uniqueTags.length - 8} more
                  </span>
                )}
              </div>
            </div>
          )}
        </header>

        {/* Posts Grid */}
        {posts?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-8 bg-white rounded-2xl shadow-md">
              <svg 
                className="w-16 h-16 mx-auto text-gray-400 mb-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-600 text-lg">No blog posts found.</p>
              <p className="text-gray-400 text-sm mt-2">Check back soon for new content!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;