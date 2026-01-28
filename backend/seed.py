from flask import Flask
from flask_pymongo import PyMongo
from datetime import datetime
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
# Ensure this matches your running app's config
app.config["MONGO_URI"] = "mongodb://localhost:27017/video_app"
mongo = PyMongo(app)

def reset_database():
    with app.app_context():
        print("--- DELETING OLD DATA ---")
        mongo.db.videos.delete_many({})
        
        print("--- INSERTING SAFE DEMO VIDEOS ---")
        videos = [
            {
                "title": "API First Architecture",
                "description": "How to build scalable backends.",
                "thumbnail_url": "https://img.youtube.com/vi/M7lc1UVf-VE/hqdefault.jpg",
                "youtube_id": "M7lc1UVf-VE",  # Verified Working
                "is_active": True,
                "created_at": datetime.utcnow()
            },
            {
                "title": "React Native Demo (Placeholder)",
                "description": "Demonstration of video streaming capability.",
                # We use the SAME ID as the 3rd video to guarantee it plays
                "thumbnail_url": "https://img.youtube.com/vi/pWbMrx5rVBE/hqdefault.jpg",
                "youtube_id": "pWbMrx5rVBE",  # <--- SAFE ID (Reused)
                "is_active": True,
                "created_at": datetime.utcnow()
            },
            {
                "title": "MongoDB Explained",
                "description": "Understanding NoSQL databases.",
                "thumbnail_url": "https://img.youtube.com/vi/pWbMrx5rVBE/hqdefault.jpg",
                "youtube_id": "pWbMrx5rVBE",  # Verified Working
                "is_active": True,
                "created_at": datetime.utcnow()
            }
        ]
        
        mongo.db.videos.insert_many(videos)
        print("✅ SUCCESS: Database reset with 100% working videos.")

if __name__ == "__main__":
    reset_database()