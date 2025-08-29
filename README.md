# 💕 Casanova - Love Platform

A full-stack platform for sharing romantic quotes, poetry, and thoughts.

## Features

- 📝 Share quotes, poetry, and romantic thoughts
- 🔍 Browse and filter content by type
- 💖 Beautiful romantic-themed UI
- 📱 Responsive design

## Quick Start

### Backend Setup
```bash
cd backend
pip install -r requirements.txt

# Setup PostgreSQL database 'casanova_db'
# Then run:
python app.py

# Optional: Add sample data
python seed_data.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Usage

1. Browse existing romantic content
2. Filter by quotes, poetry, or thoughts
3. Click "Share Love ❤️" to add your own content
4. Enjoy the romantic atmosphere! 💕

## Tech Stack

- **Frontend**: React + Vite + React Router
- **Backend**: Flask + Python
- **Database**: PostgreSQL
- **Styling**: Custom CSS with romantic theme

## Sample Data

Run `python seed_data.py` to populate the database with:
- 8 romantic posts (quotes, poetry, thoughts)
- Sample comments and likes
- Various authors for testing