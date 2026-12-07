// --------------------- SPOTIFY ROUTES -------------------->
// define the spotify routes
const express = require("express");
const spotifyController = require("../controllers/spotifyController");
const router = new express.Router();

// build endpoints | place middleware and controllers here

// I think I want to add one more route to check the status.
router.get("/login", spotifyController.login);
router.get("/callback", spotifyController.callback);
router.get("/search", spotifyController.search);
router.get("/status", spotifyController.status);

module.exports = router;