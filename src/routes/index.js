const express = require("express");
const playerRoutes = require("./player.routes");
const tournamentRoutes = require("./tournament.routes");
const leaderboardRoutes = require("./leaderboard.routes");

const router = express.Router();

router.use("/players", playerRoutes);
router.use("/tournaments", tournamentRoutes);
router.use("/tournaments", leaderboardRoutes);

module.exports = router;
