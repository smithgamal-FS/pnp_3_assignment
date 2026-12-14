// --------------------- SPOTIFY ROUTES -------------------->
// define the spotify routes
const express = require("express");
const spotifyController = require("../controllers/spotifyController");
const auth = require("../middleware/auth");
const router = new express.Router();

// I will protect this route to only show when authenticated later
router.get("/", spotifyController.info)

// this route redirects the user to the spotify login page to authenticate and authorize the app to access their spotify account.
router.get("/login", spotifyController.login);

// this route will be used to handle the callback from spotify after the user logs in and redirects to the home page.
router.get("/callback", auth.check, spotifyController.token);

// status will check if the user is authenticated and has a valid token, if not it will redirect to login.
router.get("/status", auth.check, spotifyController.status);

// this route will be used to search for songs, artists, and albums.
router.get("/search", auth.check, spotifyController.search);

// this route disconnects from Spotify and I need to test it more
router.post("/disconnect",auth.check, spotifyController.disconnect)


module.exports = router;