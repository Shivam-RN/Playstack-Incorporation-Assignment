const Tournament = require("../models/Tournament.model");
const Player = require("../models/Player.model");
const Registration = require("../models/Registration.model");
const Score = require("../models/Score.model");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");

const createTournament = async (req, res, next) => {
  try {
    const { name, maxPlayers } = req.body;

    const tournament = await Tournament.create({ name, maxPlayers });

    return res
      .status(201)
      .json(new ApiResponse(201, tournament, "Tournament created successfully"));
  } catch (error) {
    next(error);
  }
};

const registerPlayer = async (req, res, next) => {
  try {
    const { id: tournamentId } = req.params;
    const { playerId } = req.body;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, "Tournament not found");
    }

    const player = await Player.findById(playerId);
    if (!player) {
      throw new ApiError(404, "Player not found");
    }

    const existingRegistration = await Registration.findOne({
      tournamentId,
      playerId,
    });
    if (existingRegistration) {
      throw new ApiError(409, "Player is already registered for this tournament");
    }

    const currentRegistrations = await Registration.countDocuments({
      tournamentId,
    });
    if (currentRegistrations >= tournament.maxPlayers) {
      throw new ApiError(400, "Tournament is full");
    }

    const registration = await Registration.create({ tournamentId, playerId });

    return res
      .status(201)
      .json(new ApiResponse(201, registration, "Player registered successfully"));
  } catch (error) {
    next(error);
  }
};

const submitScore = async (req, res, next) => {
  try {
    const { id: tournamentId } = req.params;
    const { playerId, score } = req.body;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, "Tournament not found");
    }

    const registration = await Registration.findOne({ tournamentId, playerId });
    if (!registration) {
      throw new ApiError(400, "Player is not registered for this tournament");
    }

    const updatedScore = await Score.findOneAndUpdate(
      { tournamentId, playerId },
      { score },
      { new: true, upsert: true, runValidators: true }
    );

    return res
      .status(200)
      .json(new ApiResponse(200, updatedScore, "Score submitted successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = { createTournament, registerPlayer, submitScore };
