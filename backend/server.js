import express from 'express';
import cors from 'cors';
import db from './database.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Get all posts
app.get('/api/posts', (req, res) => {
  const { type, author, search } = req.query;
  let query = 'SELECT * FROM posts';
  let params = [];
  let conditions = [];
  
  if (type) {
    conditions.push('type = ?');
    params.push(type);
  }
  
  if (author) {
    conditions.push('author = ?');
    params.push(author);
  }
  
  if (search) {
    conditions.push('(title LIKE ? OR content LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }
  
  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }
  
  query += ' ORDER BY created_at DESC';
  
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Create new post
app.post('/api/posts', (req, res) => {
  const { type, title, content, author } = req.body;
  
  if (!type || !content || !author) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  db.run(
    'INSERT INTO posts (type, title, content, author) VALUES (?, ?, ?, ?)',
    [type, title, content, author],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Post created successfully' });
    }
  );
});

// Like a post
app.post('/api/posts/:id/like', (req, res) => {
  const { id } = req.params;
  
  db.run(
    'UPDATE posts SET likes = likes + 1 WHERE id = ?',
    [id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Post liked successfully' });
    }
  );
});

// Get comments for a post
app.get('/api/posts/:id/comments', (req, res) => {
  const { id } = req.params;
  
  db.all(
    'SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC',
    [id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// Add comment to a post
app.post('/api/posts/:id/comments', (req, res) => {
  const { id } = req.params;
  const { author, content } = req.body;
  
  if (!author || !content) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  db.run(
    'INSERT INTO comments (post_id, author, content) VALUES (?, ?, ?)',
    [id, author, content],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Comment added successfully' });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Love platform API running on port ${PORT}`);
});