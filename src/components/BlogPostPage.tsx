// BlogPostPage.tsx
import React,{ useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { PostContent } from '../Api/Types';
import { fetchPostBySlug } from '../Api/postApi';
import { useParams } from 'react-router-dom';
import './BlogPost.css';

// NOTE: Replace this with your actual hook to get the URL parameter


const BlogPostPage: React.FC = () => {
  // The key 'slug' must match the dynamic segment defined in the Route: /post/:slug
  const { slug } = useParams<{ slug: string }>();

 
  // 2. Use useQuery to fetch the data
  const { 
    data: post,      // The fetched PostContent object
    isLoading,    // True while fetching
    isError,      // True if the fetch fails
    error,        // The error object
    isFetching    // True if a background refetch is happening
  } = useQuery<PostContent, Error>({
    // Query Key: Crucial for caching. It changes when the slug changes.
    queryKey: ['blogPost', slug], 
    // Query Function: Pass the slug to the fetching function
    queryFn: () => fetchPostBySlug(slug as string),
    // Ensure the query is only executed if the slug exists
    enabled: !!slug,
    // Keep the detailed post fresh for a long time
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  // --- Handle Loading State ---
  if (isLoading || isFetching) {
    return (
      <div className="text-center py-20 text-xl text-gray-600">
        Loading post content for **{slug}**... ⏳
      </div>
    );
  }

  // --- Handle Error State ---
  if (isError) {
    return (
      <div className="text-center py-20 text-red-600">
        <h2 className="text-2xl font-bold">Error Fetching Post</h2>
        <p className="text-gray-500 mt-2">Details: {error.message}</p>
      </div>
    );
  }
  
  // Also handle the case where data is null (shouldn't happen with enabled: !!slug, but good practice)
  if (!post) {
      return (
         <div className="text-center py-20 text-gray-600">Post not found.</div>
      );
  }

  // --- Handle Success State ---
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <header className="mb-10 border-b pb-6">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          {post.title}
        </h1>
        <p className="text-md text-gray-500">
          Published: {post.date} | Read Time: **{post.readTimeMinutes} min**
        </p>
        <div className="mt-3 space-x-2">
          {post.tags.map((tag) => (
            <span key={tag} className="inline-block bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </header>
      
      <main className="prose lg:prose-xl">
        <div className="blog-post-container">
        {/* Render the HTML content */}
        <div className="content-body" dangerouslySetInnerHTML={{ __html: post.htmlContent }} />
        </div>
      </main>
      
      <footer className="mt-12 pt-6 border-t text-center">
        <a href="/" className="text-indigo-600 hover:text-indigo-800 transition duration-150">
          &larr; Back to Blog List
        </a>
      </footer>
    </div>
  );
};

export default BlogPostPage;