const Tournament = require("../models/Tournament.model");
const Score = require("../models/Score.model");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");


const buildRankedList = async (tournamentId) => {
  const scores = await Score.find({ tournamentId })
    .populate("playerId", "name email country")
    .sort({ score: -1 });

  let rank = 0;
  let lastScore = null;

  return scores.map((entry, index) => {
    if (entry.score !== lastScore) {
      rank = index + 1;
      lastScore = entry.score;
    }

    return {
      playerId: entry.playerId._id,
      name: entry.playerId.name,
      email: entry.playerId.email,
      country: entry.playerId.country,
      score: entry.score,
      rank,
    };
  });
};

const getLeaderboard = async (req, res, next) => {
  try {
    const { id: tournamentId } = req.params;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, "Tournament not found");
    }

    const leaderboard = await buildRankedList(tournamentId);

    return res
      .status(200)
      .json(new ApiResponse(200, leaderboard, "Leaderboard fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const getPlayerRank = async (req, res, next) => {
  try {
    const { id: tournamentId, playerId } = req.params;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, "Tournament not found");
    }

    const leaderboard = await buildRankedList(tournamentId);
    const playerEntry = leaderboard.find(
      (entry) => entry.playerId.toString() === playerId
    );

    if (!playerEntry) {
      throw new ApiError(404, "Score not found for this player in the tournament");
    }

    return res
      .status(200)
      .json(new ApiResponse(200, playerEntry, "Player rank fetched successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = { getLeaderboard, getPlayerRank };
