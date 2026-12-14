// ----------------- SPOTIFY CONTROLLER ------------>

const {
  JWT_SECRET,
  NODE_ENV,
  SPOTIFY_CLIENT_ID,
  SPOTIFY_CLIENT_SECRET,
  SPOTIFY_REDIRECT_URI,
} = process.env;
const SpotifyToken = require("../models/SpotifyToken");
const jwt = require("jsonwebtoken");

// ----------------- DB LANDING MESSAGE ------------>>>

const info = async (req, res) => {
  res.status(200).send("<h1>PnP 3 Assignment Online</h1>");
};

// ------------------ SPOTIFY LOGIN --------------->>>

const login = async (req, res) => {
  // console.log(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REDIRECT_URI);
  const state = 1234567890; // Replace with MathRandom?
  const params = new URLSearchParams({
    client_id: SPOTIFY_CLIENT_ID,
    response_type: "code",
    redirect_uri: SPOTIFY_REDIRECT_URI,
    state: state,
  });

  res.redirect(`https://accounts.spotify.com/authorize?${params}`);
};

// --------------- SPOTIFY TOKEN REQUEST -------->>>

const requestToken = async (tokenValue, grant_type) => {
  const basic = Buffer.from(
    `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`,
  ).toString("base64");

  // body selector between access and request tokens
  const bodyParams =
    grant_type === "refresh_token"
      ? new URLSearchParams({
          grant_type,
          refresh_token: tokenValue,
        })
      : new URLSearchParams({
          grant_type,
          code: tokenValue,
          redirect_uri: SPOTIFY_REDIRECT_URI,
        });

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: bodyParams,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data.error_description || "Failed to request token from Spotify",
    );
  }

  return data;
};

// ---------------- TOKEN HANDLER ------------->>>

const cookieOptions = {
  httpOnly: true,
  secure: NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
};

const token = async (req, res) => {
  console.log("Token requested");
  const { code, state, error } = req.query;

  // reject/redirect if cookie and access code is missing
  if (!req.sessionToken && !code) {
    console.log(`Error at token function: ${error}`);
    return res.redirect("http://127.0.0.1:3001/spotify/v1/login");
  }
  // ------------ TOKEN CREATE ------------>
  if (code) {
    try {
      const tokenData = await requestToken(code, "authorization_code");
      const savedToken = await SpotifyToken.create(tokenData);
      const sessionToken = jwt.sign({ id: savedToken._id }, JWT_SECRET, {
        expiresIn: "1d",
      });
      res.cookie("sessionToken", sessionToken, cookieOptions);
      console.log("Token created successfully!");
      return res.redirect("http://127.0.0.1:5173/");
    } catch (error) {
      console.error("Error during Spotify Callback:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
  // ------------- TOKEN UPDATE ------------>
  if (req.sessionToken && !code) {
    try {
      const dbToken = await SpotifyToken.findById(req.sessionToken.id);
      if (!dbToken) {
        return res.status(401).json({ message: "Session not found" });
      }

      const expirationTime = new Date(
        dbToken.updatedAt.getTime() + dbToken.expires_in * 1000,
      );
      if (new Date() >= expirationTime) {
        const updatedTokenData = await requestToken(
          dbToken.refresh_token,
          "refresh_token",
        );
        await SpotifyToken.updateOne({ _id: dbToken._id }, updatedTokenData);

        const newSessionToken = jwt.sign({ id: dbToken._id }, JWT_SECRET, {
          expiresIn: "1d",
        });
        res.cookie("sessionToken", newSessionToken, cookieOptions);
      }
      return res.status(200).json({ authenticated: true });
    } catch (error) {
      console.error("Error during Spotify Token Refresh", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
};;;;;

// ------------- SEARCH HANDLER --------------->>>
const search = async (req, res) => {
  try {
    const {
      q,
      type = "track,artist,album,playlist,show",
      limit = 10,
      offset = 0,
    } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const dbToken = await SpotifyToken.findById(req.sessionToken.id);
    if (!dbToken || !dbToken.access_token) {
      return res.status(401).json({ message: "Session not found" });
    }

    const params = new URLSearchParams({
      q: q.trim(),
      type,
      limit: String(limit),
      offset: String(offset),
    });

    // send query with access token to spotify
    const spotifyRes = await fetch(
      `https://api.spotify.com/v1/search?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${dbToken.access_token}`,
        },
      },
    );

    if (!spotifyRes.ok) {
      const errorData = await spotifyRes.json().catch(() => ({}));
      return res.status(spotifyRes.status).json({
        message: "Search failed!",
        error: errorData,
      });
    }
    const data = await spotifyRes.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error in search controller", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const status = async (req, res) => {
  if (!req.sessionToken) {
    return res.status(200).json({ authenticated: false });
  }
  const secondsLeft = Math.max(
    0,
    req.sessionToken.exp - Math.floor(Date.now() / 1000),
  );
  // If I have time I want to implement the expiration time into a client side view
  return res
    .status(200)
    .json({ authenticated: true, expiresInSeconds: secondsLeft });
};

// -------------- CLEAR SESSION TOKEN ---------->>

const disconnect = async (req, res) => {
  // possibly add the deletion of the DB entry to clear it all
  res.clearCookie("sessionToken", {
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: "lax",
  });
  res.status(200).json({ message: "Disconnected!" });
};

module.exports = { disconnect, info, login, search, status, token };