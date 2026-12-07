// ----------------- SPOTIFY TOKEN MODEL ---------------->
"use strict";
const mongoose = require("mongoose");

const spotifySchema = new mongoose.Schema(
  {
    access_token: { type: String },
    token_type: { type: String },
    scope: { type: String },
    expires_in: { type: Number },
    refresh_token: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("SpotifyToken", spotifySchema)