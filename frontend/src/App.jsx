import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'quote',
    title: '',
    content: '',
    author: ''
  });

  useEffect(() => {
    fetchPosts();
  }, [filter]);

  const fetchPosts = async () => {
    try {
      const url = filter === 'all' ? `${API_URL}/posts` : `${API_URL}/posts?type=${filter}`;
      const response = await fetch(url);
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      setFormData({ type: 'quote', title: '', content: '', author: '' });
      setShowForm(false);
      fetchPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>💕 Casanova</h1>
          <span>Love Platform</span>
        </div>
        <div className="navbar-menu">
          <button 
            className={filter === 'all' ? 'nav-link active' : 'nav-link'} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'quote' ? 'nav-link active' : 'nav-link'} 
            onClick={() => setFilter('quote')}
          >
            Quotes
          </button>
          <button 
            className={filter === 'poetry' ? 'nav-link active' : 'nav-link'} 
            onClick={() => setFilter('poetry')}
          >
            Poetry
          </button>
          <button 
            className={filter === 'thought' ? 'nav-link active' : 'nav-link'} 
            onClick={() => setFilter('thought')}
          >
            Thoughts
          </button>
          <button className="share-btn" onClick={() => setShowForm(!showForm)}>
            Share Love ❤️
          </button>
        </div>
      </nav>

      {showForm && (
        <form className="form" onSubmit={handleSubmit}>
          <select 
            value={formData.type} 
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="quote">Quote</option>
            <option value="poetry">Poetry</option>
            <option value="thought">Thought</option>
          </select>
          
          {formData.type !== 'thought' && (
            <input
              type="text"
              placeholder="Title (optional)"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          )}
          
          <textarea
            placeholder="Share your romantic content..."
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            required
          />
          
          <input
            type="text"
            placeholder="Your name"
            value={formData.author}
            onChange={(e) => setFormData({...formData, author: e.target.value})}
            required
          />
          
          <div>
            <button type="submit">Share</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <main className="posts">
        {posts.map(post => (
          <article key={post.id} className={`post ${post.type}`}>
            <div className="post-header">
              <span className="type">{post.type}</span>
              <time>{new Date(post.created_at).toLocaleDateString()}</time>
            </div>
            {post.title && <h3>{post.title}</h3>}
            <div className="content">{post.content}</div>
            <div className="author">— {post.author}</div>
          </article>
        ))}
        {posts.length === 0 && (
          <div className="empty">No posts yet. Be the first to share some love! 💝</div>
        )}
      </main>
    </div>
  );
}

export default App;