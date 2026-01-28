# 📱 API-First Video Streaming App

A full-stack mobile application built with **React Native (Expo)** and **Flask (Python)**. This project demonstrates secure authentication, RESTful API architecture, and real-time database integration.

## 🚀 Key Features
* **Full Stack Architecture**: Python Flask backend + React Native frontend.
* **Secure Authentication**: JWT (JSON Web Tokens) for secure login/signup.
* **Real-Time Data**: Dynamic video fetching from MongoDB.
* **Secure Streaming**: Hides raw video URLs from the client for security.

## 🛠️ Tech Stack
* **Frontend**: React Native, Expo, Axios
* **Backend**: Flask, PyMongo, JWT-Extended
* **Database**: MongoDB (Local)

## ⚙️ Setup Instructions

### 1. Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install flask flask-pymongo flask-jwt-extended flask-cors python-dotenv
python app.py
# Server runs on [http://192.168.1.13:5000](http://192.168.1.13:5000)

cd frontend
npm install
npx expo start -c
# Scan QR code with Expo Go app


3. Database
Ensure MongoDB is running locally on port 27017.

Database Name: video_app

Collections: users, videos

📝 API Endpoints
POST /auth/signup - Register new user

POST /auth/login - Authenticate & retrieve JWT

GET /dashboard - Fetch video list (Protected)

GET /video/<id>/stream - Stream secure video content