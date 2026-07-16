const express = require("express");
const { body, param } = require("express-validator");
const {
  createTournament,
  registerPlayer,
  submitScore,
} = require("../controllers/tournament.controller");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("maxPlayers")
      .isInt({ gt: 0 })
      .withMessage("maxPlayers must be greater than 0"),
  ],
  validateRequest,
  createTournament
);

router.post(
  "/:id/register",
  [
    param("id").isMongoId().withMessage("Invalid tournament id"),
    body("playerId").isMongoId().withMessage("Invalid player id"),
  ],
  validateRequest,
  registerPlayer
);

router.post(
  "/:id/score",
  [
    param("id").isMongoId().withMessage("Invalid tournament id"),
    body("playerId").isMongoId().withMessage("Invalid player id"),
    body("score").isFloat({ min: 0 }).withMessage("Score must be 0 or greater"),
  ],
  validateRequest,
  submitScore
);

module.exports = router;
