import { Router, Request, Response } from 'express';
import { createPost, getAllPosts, getPostById } from '../db';
import { Post } from '../types';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  const posts: Post[] = getAllPosts().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  res.json(posts);
});

router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const post = getPostById(id);
  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }
  res.json(post);
});

router.post('/', (req: Request, res: Response) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  const newPost = createPost(title, content);
  res.status(201).json(newPost);
});

export default router;
