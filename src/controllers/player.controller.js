const Player = require("../models/Player.model");
const ApiResponse = require("../utils/ApiResponse");

const createPlayer = async (req, res, next) => {
  try {
    const { name, email, country } = req.body;

    const player = await Player.create({ name, email, country });

    return res
      .status(201)
      .json(new ApiResponse(201, player, "Player created successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = { createPlayer };
