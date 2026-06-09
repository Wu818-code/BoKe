import { Post } from './types';

const API_BASE = typeof window !== 'undefined' && window.location.hostname === 'localhost' 
  ? 'http://localhost:4000'
  : '';

const API_URL = `${API_BASE}/api/posts`;

export async function fetchPosts(): Promise<Post[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Unable to load posts');
  }
  return response.json();
}

export async function createPost(data: { title: string; content: string }): Promise<Post> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Unable to create the post');
  }

  return response.json();
}
