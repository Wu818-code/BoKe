import { VercelRequest, VercelResponse } from '@vercel/node';
import fs from 'fs';
import path from 'path';

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

const dataDir = path.join(process.cwd(), 'data');
const filePath = path.join(dataDir, 'posts.json');

function readPosts(): Post[] {
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as Post[];
  } catch {
    return [];
  }
}

function writePosts(posts: Post[]) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2), 'utf-8');
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    const posts = readPosts().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return res.status(200).json(posts);
  }

  if (req.method === 'POST') {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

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

    return res.status(201).json(newPost);
  }

  res.status(405).json({ message: 'Method not allowed' });
}
