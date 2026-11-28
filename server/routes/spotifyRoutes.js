// --------------------- SPOTIFY ROUTES -------------------->
// define the spotify routes
const express = require("express");
const spotifyController = require("../controllers/spotifyController");
const router = new express.Router();

// build endpoints

router.get("/login", spotifyController.login);

module.exports = router;