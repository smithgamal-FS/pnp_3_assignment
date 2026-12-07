// ----------------- SPOTIFY CONTROLLER ------------>
// spotify controller logic here
const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REDIRECT_URI } =
  process.env;
const SpotifyToken = require("../models/SpotifyToken");

// entry point for spotify login
const login = async (req, res) => {
  // console.log(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REDIRECT_URI);
  const state = 1234567890; // Replace with JWT?`
  const params = new URLSearchParams({
    client_id: SPOTIFY_CLIENT_ID,
    response_type: "code",
    redirect_uri: SPOTIFY_REDIRECT_URI,
    state: state,
  });

  res.redirect(`https://accounts.spotify.com/authorize?${params}`);
};
//
//
async function requestToken(code, grant_type) {
  const basic = Buffer.from(
    `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`,
  ).toString("base64");

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      code,
      grant_type,
      redirect_uri: SPOTIFY_REDIRECT_URI,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data.error_description || "Failed to request token from Spotify",
    );
  }

  return data;
}

const callback = async (req, res) => {
  const { code, state, error } = req.query;

  console.log("Spotify callback received:", { code, state, error });

  await requestToken(code, "authorization_code")
    .then((tokenData) => {
      console.log("Spotify token received:", tokenData);
      // Save the token data to the database
      return SpotifyToken.create(tokenData);
    })
    .then(() => {
      console.log("Spotify token saved successfully");
      res.redirect("http://localhost:5173/");
    })
    .catch((err) => {
      console.error("Error during Spotify callback:", err);
      res.status(500).json({ message: "Internal server error" });
    });
};

const search = async (req, res) => {
  res.redirect("/search");
};

const status = async (req, res) => {
  // Check for a token on the local storage or send to auth middleware to check if the user is authenticated
};

module.exports = { login, callback, search, status };