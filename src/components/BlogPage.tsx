// BlogPage.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import type { PostMeta } from '../Api/Types';
import { fetchAllPosts } from '../Api/postApi';
import { Link } from 'react-router-dom';

interface PostCardProps {
  post: {
    slug: string;
    title: string;
    // ... other meta data
  };
}
// Example PostCard structure for type reference
const PostCard: React.FC<PostCardProps> = ({ post }) => {
  // Construct the destination path using a template literal
  const postUrl = `/post/${post.slug}`;
  
  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg transition duration-200">
      <h2 className="text-2xl font-semibold mb-2">
        {/* Use the Link component for navigation */}
        <Link to={postUrl} className="text-indigo-600 hover:text-indigo-800">
          {post.title}
        </Link>
      </h2>
      <p>A short excerpt or description...</p>
      {/* Optional: A separate button/link */}
      <Link to={postUrl} className="mt-3 inline-block text-sm text-indigo-500 font-medium">
        Read More &rarr;
      </Link>
    </div>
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
      <div className="text-center py-20 text-xl text-gray-600">
        Loading the latest posts... ⏳
      </div>
    );
  }

  // --- 2. Handle Error State ---
  if (isError) {
    return (
      <div className="text-center py-20 text-red-600">
        <h2 className="text-2xl font-bold">Error Fetching Posts!</h2>
        <p className="text-gray-500 mt-2">Error Details: {error.message}</p>
      </div>
    );
  }

  // --- 3. Handle Success State (posts is definitely an array of PostMeta[]) ---
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10 border-b pb-4">
        The Simple Blog ✨
      </h1>

      <div className="space-y-12">
        {posts?.length ? (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <p className="text-gray-600">No blog posts found.</p>
        )}
      </div>
    </div>
  );
};

export default BlogPage;