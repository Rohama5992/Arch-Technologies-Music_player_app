const Playlist = require("../models/Playlist");
const Song = require("../models/Song");

// ================= CREATE PLAYLIST =================
const createPlaylist = async (req, res) => {
  try {
    const { userId, name } = req.body;

    if (!userId || !name) {
      return res.status(400).json({ message: "UserId and playlist name are required" });
    }

    const playlist = await Playlist.create({
      userId,
      name,
      songs: []
    });

    res.status(201).json(playlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET USER PLAYLISTS =================
const getPlaylistsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const playlists = await Playlist.find({ userId }).populate("songs");

    res.status(200).json(playlists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= ADD SONG TO PLAYLIST =================
const addSongToPlaylist = async (req, res) => {
  try {
    const { playlistId, songId } = req.body;

    if (!playlistId || !songId) {
      return res.status(400).json({ message: "playlistId and songId required" });
    }

    const playlist = await Playlist.findById(playlistId);
    const song = await Song.findById(songId);

    if (!playlist) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }

    // Prevent duplicate songs
    if (playlist.songs.includes(songId)) {
      return res.status(400).json({ message: "Song already in playlist" });
    }

    playlist.songs.push(songId);
    await playlist.save();

    res.status(200).json({
      message: "Song added successfully",
      playlist
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= REMOVE PLAYLIST =================
const deletePlaylist = async (req, res) => {
  try {
    const { id } = req.params;

    const playlist = await Playlist.findByIdAndDelete(id);

    if (!playlist) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    res.status(200).json({ message: "Playlist deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPlaylist,
  getPlaylistsByUser,
  addSongToPlaylist,
  deletePlaylist
};