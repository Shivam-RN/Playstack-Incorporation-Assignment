const mongoose = require("mongoose");

const tournamentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    maxPlayers: {
      type: Number,
      required: [true, "maxPlayers is required"],
      min: [1, "maxPlayers must be greater than 0"],
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model("Tournament", tournamentSchema);
