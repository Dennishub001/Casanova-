from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_db_connection, init_db
import os

app = Flask(__name__)
CORS(app)

# Initialize database
init_db()

@app.route('/api/posts', methods=['GET'])
def get_posts():
    conn = get_db_connection()
    cur = conn.cursor()
    
    type_filter = request.args.get('type')
    author_filter = request.args.get('author')
    search = request.args.get('search')
    
    query = 'SELECT * FROM posts'
    params = []
    conditions = []
    
    if type_filter:
        conditions.append('type = %s')
        params.append(type_filter)
    
    if author_filter:
        conditions.append('author = %s')
        params.append(author_filter)
    
    if search:
        conditions.append('(title ILIKE %s OR content ILIKE %s)')
        params.extend([f'%{search}%', f'%{search}%'])
    
    if conditions:
        query += ' WHERE ' + ' AND '.join(conditions)
    
    query += ' ORDER BY created_at DESC'
    
    cur.execute(query, params)
    posts = cur.fetchall()
    
    result = []
    for post in posts:
        result.append({
            'id': post[0],
            'type': post[1],
            'title': post[2],
            'content': post[3],
            'author': post[4],
            'likes': post[5],
            'created_at': post[6].isoformat() if post[6] else None
        })
    
    cur.close()
    conn.close()
    return jsonify(result)

@app.route('/api/posts', methods=['POST'])
def create_post():
    data = request.get_json()
    
    conn = get_db_connection()
    cur = conn.cursor()
    
    cur.execute(
        'INSERT INTO posts (type, title, content, author) VALUES (%s, %s, %s, %s) RETURNING id',
        (data['type'], data.get('title'), data['content'], data['author'])
    )
    
    post_id = cur.fetchone()[0]
    conn.commit()
    cur.close()
    conn.close()
    
    return jsonify({'id': post_id, 'message': 'Post created successfully'})

@app.route('/api/posts/<int:post_id>/like', methods=['POST'])
def like_post(post_id):
    conn = get_db_connection()
    cur = conn.cursor()
    
    cur.execute('UPDATE posts SET likes = likes + 1 WHERE id = %s', (post_id,))
    conn.commit()
    cur.close()
    conn.close()
    
    return jsonify({'message': 'Post liked successfully'})

@app.route('/api/posts/<int:post_id>/comments', methods=['GET'])
def get_comments(post_id):
    conn = get_db_connection()
    cur = conn.cursor()
    
    cur.execute('SELECT * FROM comments WHERE post_id = %s ORDER BY created_at ASC', (post_id,))
    comments = cur.fetchall()
    
    result = []
    for comment in comments:
        result.append({
            'id': comment[0],
            'post_id': comment[1],
            'author': comment[2],
            'content': comment[3],
            'created_at': comment[4].isoformat() if comment[4] else None
        })
    
    cur.close()
    conn.close()
    return jsonify(result)

@app.route('/api/posts/<int:post_id>/comments', methods=['POST'])
def add_comment(post_id):
    data = request.get_json()
    
    conn = get_db_connection()
    cur = conn.cursor()
    
    cur.execute(
        'INSERT INTO comments (post_id, author, content) VALUES (%s, %s, %s) RETURNING id',
        (post_id, data['author'], data['content'])
    )
    
    comment_id = cur.fetchone()[0]
    conn.commit()
    cur.close()
    conn.close()
    
    return jsonify({'id': comment_id, 'message': 'Comment added successfully'})

if __name__ == '__main__':
    app.run(debug=True, port=3001)