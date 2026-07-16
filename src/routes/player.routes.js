const express = require("express");
const { body } = require("express-validator");
const { createPlayer } = require("../controllers/player.controller");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").trim().isEmail().withMessage("A valid email is required"),
    body("country").trim().notEmpty().withMessage("Country is required"),
  ],
  validateRequest,
  createPlayer
);

module.exports = router;
