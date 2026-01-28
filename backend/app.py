from flask import Flask, request, jsonify
from flask_pymongo import PyMongo
from flask_jwt_extended import JWTManager, create_access_token, create_refresh_token, jwt_required, get_jwt_identity
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from bson import ObjectId
from datetime import datetime
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

# FINAL CORS FIX: Allows Web (localhost) & Mobile (192.168.1.13)
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

app.config["MONGO_URI"] = "mongodb://localhost:27017/video_app"
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "secret-key-123")

mongo = PyMongo(app)
jwt = JWTManager(app)

@app.route('/auth/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    print(f"Login Attempt: {email}")

    user = mongo.db.users.find_one({"email": email})
    if user and check_password_hash(user['password_hash'], password):
        access_token = create_access_token(identity=str(user['_id']))
        refresh_token = create_refresh_token(identity=str(user['_id']))
        print("Login SUCCESS (200)")
        return jsonify(access_token=access_token, refresh_token=refresh_token), 200
    
    return jsonify({"msg": "Invalid credentials"}), 401

@app.route('/dashboard', methods=['GET'])
@jwt_required()
def dashboard():
    videos = list(mongo.db.videos.find({"is_active": True}).limit(3))
    print(f"Dashboard: Sending {len(videos)} videos")
    for v in videos:
        v['_id'] = str(v['_id'])
        v.pop('youtube_id', None) 
    return jsonify(videos), 200

# VIDEO PLAYER ROUTE (Critical for Presentation)
@app.route('/video/<video_id>/stream', methods=['GET'])
def stream_video(video_id):
    try:
        video = mongo.db.videos.find_one({"_id": ObjectId(video_id)})
        if video and "youtube_id" in video:
            return f"""
            <html><body style="margin:0;background:black;display:flex;justify-content:center;height:100vh;">
            <iframe width="100%" height="100%" src="https://www.youtube.com/embed/{video['youtube_id']}?autoplay=1" frameborder="0" allowfullscreen></iframe>
            </body></html>
            """
    except Exception as e:
        print(f"Stream Error: {e}")
    return "Video not found", 404

@app.route('/auth/signup', methods=['POST'])
def signup():
    data = request.json
    hashed_password = generate_password_hash(data['password'])
    user_id = mongo.db.users.insert_one({
        "name": data['name'],
        "email": data['email'],
        "password_hash": hashed_password,
        "created_at": datetime.utcnow()
    }).inserted_id
    print(f"User Created: {data['email']}")
    return jsonify({"msg": "User created", "id": str(user_id)}), 201

if __name__ == '__main__':
    print("Server running on 0.0.0.0:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)