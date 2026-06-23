const mongoose = require("mongoose");

const playlistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song",
        default: []
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Playlist", playlistSchema);