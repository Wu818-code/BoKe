import fs from 'fs';
import path from 'path';
import { Post } from './types';

const dataDir = path.join(process.cwd(), 'data');
const filePath = path.join(dataDir, 'posts.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function readPosts(): Post[] {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  try {
    return JSON.parse(raw) as Post[];
  } catch {
    return [];
  }
}

function writePosts(posts: Post[]) {
  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2), 'utf-8');
}

export function getAllPosts(): Post[] {
  return readPosts();
}

export function getPostById(id: number): Post | undefined {
  return readPosts().find((post) => post.id === id);
}

export function createPost(title: string, content: string): Post {
  const posts = readPosts();
  const id = posts.length > 0 ? Math.max(...posts.map((post) => post.id)) + 1 : 1;
  const newPost: Post = {
    id,
    title,
    content,
    createdAt: new Date().toISOString(),
  };
  posts.unshift(newPost);
  writePosts(posts);
  return newPost;
}
