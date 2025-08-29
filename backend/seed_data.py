from database import get_db_connection

def seed_database():
    conn = get_db_connection()
    cur = conn.cursor()
    
    # Sample posts
    sample_posts = [
        ('quote', 'Love is...', 'Love is not about how many days, months, or years you have been together. It is about how much you love each other every single day.', 'Romeo'),
        ('poetry', 'Moonlight Serenade', 'Under the silver moonlight bright,\nI think of you throughout the night.\nYour smile, your laugh, your gentle touch,\nOh darling, I love you so much.', 'Juliet'),
        ('thought', None, 'Sometimes I wonder if you know how much you mean to me. Every morning I wake up grateful that you exist in this world.', 'Sophia'),
        ('quote', 'True Love', 'True love is not about being inseparable; it is about being separated and nothing changes.', 'Marcus'),
        ('poetry', 'Garden of Hearts', 'In the garden of my heart,\nYou planted seeds of love so true.\nNow flowers bloom in every part,\nAll because I fell for you.', 'Isabella'),
        ('thought', None, 'Love is when you look into someone\'s eyes and see everything you need.', 'Alexander'),
        ('quote', 'Forever', 'I want to be your favorite hello and your hardest goodbye.', 'Victoria'),
        ('poetry', 'Starlit Promise', 'Beneath the stars so bright above,\nI promise you my endless love.\nThrough every storm and sunny day,\nMy heart is yours in every way.', 'Leonardo'),
    ]
    
    for post in sample_posts:
        cur.execute(
            'INSERT INTO posts (type, title, content, author) VALUES (%s, %s, %s, %s)',
            post
        )
    
    # Sample comments
    sample_comments = [
        (1, 'Emma', 'This is so beautiful! 💕'),
        (1, 'James', 'Exactly what I needed to read today'),
        (2, 'Aria', 'Your poetry always touches my heart'),
        (3, 'Oliver', 'I feel the same way about someone special'),
        (5, 'Luna', 'Such lovely imagery! 🌸'),
    ]
    
    for comment in sample_comments:
        cur.execute(
            'INSERT INTO comments (post_id, author, content) VALUES (%s, %s, %s)',
            comment
        )
    
    # Add some likes
    like_updates = [
        (1, 12), (2, 8), (3, 15), (4, 6), (5, 10), (6, 9), (7, 14), (8, 7)
    ]
    
    for post_id, likes in like_updates:
        cur.execute('UPDATE posts SET likes = %s WHERE id = %s', (likes, post_id))
    
    conn.commit()
    cur.close()
    conn.close()
    print("Database seeded successfully!")

if __name__ == '__main__':
    seed_database()