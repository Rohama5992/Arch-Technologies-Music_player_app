const express = require("express");
const router = express.Router();

const {
  createPlaylist,
  getPlaylistsByUser,
  addSongToPlaylist,
  deletePlaylist
} = require("../controllers/playlistController");

const protect = require("../middleware/authMiddleware");

// ================= PLAYLIST ROUTES =================

// Create new playlist (protected)
router.post("/", protect, createPlaylist);

// Get all playlists of a user (protected)
router.get("/:userId", protect, getPlaylistsByUser);

// Add song to playlist (protected)
router.put("/add-song", protect, addSongToPlaylist);

// Delete playlist (protected)
router.delete("/:id", protect, deletePlaylist);

module.exports = router;