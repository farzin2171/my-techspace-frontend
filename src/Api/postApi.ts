// postsApi.ts

import type { PostContent, PostMeta } from "./Types";


// Use a simple GET endpoint URL
const API_ENDPOINT = 'https://localhost:7146/api/Posts'; 

/**
 * Fetches all blog posts from the GET endpoint.
 */
export async function fetchAllPosts(): Promise<PostMeta[]> {
  const response = await fetch(API_ENDPOINT, {
    method: 'GET', // Changed to GET
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch blog posts. Status: ${response.status}`);
  }

  // Cast the result to the expected array of PostMeta
  const data: PostMeta[] = await response.json();
  return data;
}

const DETAIL_API_ENDPOINT = 'https://localhost:7146/api/Posts'; 

/**
 * Fetches a single blog post's full content by its slug.
 * This is a standard client-side async function.
 * @param slug The unique slug of the post to fetch.
 */
export async function fetchPostBySlug(slug: string): Promise<PostContent> {
  // Check if the slug is valid before fetching
  if (!slug) {
    throw new Error("Post slug is required for fetching content.");
  }
  
  const url = `${DETAIL_API_ENDPOINT}/${slug}`; 
  
  const response = await fetch(url, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch post content for slug: ${slug}. Status: ${response.status}`);
  }

  const data: PostContent = await response.json();
  return data;
}