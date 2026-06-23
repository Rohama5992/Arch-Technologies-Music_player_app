# 🎵 Web-Based Music Player with Playlist Management

## 📌 Project Description

This is a **full-stack web-based music player application** that allows users to play songs, manage playlists, search music, and control audio playback.
The system uses **Node.js + Express backend** with **MongoDB database** and a responsive **HTML, CSS, JavaScript frontend**.

---

## 🚀 Features

### 🎧 Music Player Features

* Play / Pause songs
* Next / Previous track
* Progress bar (seek audio)
* Volume control
* Display song title, artist, and cover image
* Auto-play next song

### 🔍 Search System

* Search songs by title
* Search songs by artist
* Live filtering

### 🎼 Playlist Management

* Create playlists
* View playlists
* Add songs to playlists
* Open playlist songs

### 👤 Backend Features

* REST API with Express.js
* MongoDB database integration
* Song, Playlist, and User models
* Scalable backend structure

### 📱 UI Features

* Responsive design (mobile + desktop)
* Dark modern Spotify-like theme
* Interactive UI with smooth animations

---

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (Vanilla JS)

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

### Other Tools

* Dotenv
* REST API
* Local Storage (optional use)

---

## 📁 Project Structure

```
music-player-app/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── player.js
│   ├── playlist.js
│   ├── search.js
│
├── backend/
│   ├── server.js
│   ├── config/db.js
│   ├── models/
│   │   ├── Song.js
│   │   ├── User.js
│   │   └── Playlist.js
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone or create project

```bash
cd music-player-app
```

### 2️⃣ Install backend dependencies

```bash
npm install
```

### 3️⃣ Setup environment variables

Create `.env` file:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/music_player_db
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### 4️⃣ Start MongoDB

Make sure MongoDB is running locally.

### 5️⃣ Run backend server

```bash
node server.js
```

---

## 🌐 API Endpoints

### 🎵 Songs

* `GET /api/songs` → Get all songs
* `POST /api/songs` → Add new song
* `DELETE /api/songs/:id` → Delete song

### 🎼 Playlists

* `GET /api/playlists/:userId`
* `POST /api/playlists`
* `PUT /api/playlists/add-song`

### 👤 Users (optional future feature)

* `POST /api/users/register`
* `POST /api/users/login`

---

## 🎮 How It Works

1. User opens the website
2. Songs are fetched from backend (MongoDB)
3. User selects a song
4. Music plays using HTML5 audio player
5. User can:

   * Control playback
   * Search songs
   * Create playlists
6. Playlist data is stored in MongoDB

---

## 🔥 Future Improvements

* JWT Authentication (Login/Register)
* Admin panel to upload songs
* Like/Favorite songs feature
* Music recommendations system
* Cloud storage for audio files
* Real-time sync between devices

---

## 👨‍💻 Author

**Developed by:** ROHAMA HAIDER
**Project Type:** Full Stack Web Development Project
**Level:** Intermediate / Advanced

---

## 📌 License

This project is for educational purposes.

---

# 🎯 Done!