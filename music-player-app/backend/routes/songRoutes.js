const express = require("express");
const router = express.Router();

const {
  getAllSongs,
  getSongById,
  addSong,
  updateSong,
  deleteSong
} = require("../controllers/songController");

const protect = require("../middleware/authMiddleware");

// ================= SONG ROUTES =================

// Get all songs (public or protected based on your choice)
router.get("/", getAllSongs);

// Get single song by ID
router.get("/:id", getSongById);

// Add new song (protected - admin feature)
router.post("/", protect, addSong);

// Update song (protected)
router.put("/:id", protect, updateSong);

// Delete song (protected)
router.delete("/:id", protect, deleteSong);

module.exports = router;