import { useEffect, useState } from 'react';
import { createPost, fetchPosts } from './api';
import { Post } from './types';

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function loadPosts() {
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      return;
    }

    setSaving(true);
    try {
      const newPost = await createPost({ title: title.trim(), content: content.trim() });
      setPosts([newPost, ...posts]);
      setTitle('');
      setContent('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="app-shell">
      <header>
        <h1>Personal Blog</h1>
        <p>Write posts and read them instantly in a simple full-stack project.</p>
      </header>

      <section className="editor">
        <h2>Create a new post</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title" />
          </label>
          <label>
            Content
            <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your post content..." rows={6} />
          </label>
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Publish'}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </section>

      <section className="posts">
        <h2>Latest posts</h2>
        {posts.length === 0 ? (
          <p>No posts yet. Create the first one!</p>
        ) : (
          posts.map((post) => (
            <article key={post.id}>
              <h3>{post.title}</h3>
              <time>{new Date(post.createdAt).toLocaleString()}</time>
              <p>{post.content}</p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default App;
