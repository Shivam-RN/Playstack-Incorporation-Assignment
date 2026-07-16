const express = require("express");
const { param } = require("express-validator");
const {
  getLeaderboard,
  getPlayerRank,
} = require("../controllers/leaderboard.controller");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.get(
  "/:id/leaderboard",
  [param("id").isMongoId().withMessage("Invalid tournament id")],
  validateRequest,
  getLeaderboard
);

router.get(
  "/:id/player/:playerId",
  [
    param("id").isMongoId().withMessage("Invalid tournament id"),
    param("playerId").isMongoId().withMessage("Invalid player id"),
  ],
  validateRequest,
  getPlayerRank
);

module.exports = router;
