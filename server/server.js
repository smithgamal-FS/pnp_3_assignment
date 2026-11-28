// ----------------- SERVER MAIN ----------------->
// establish the server app here

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const { spotifyRoute } = require("./routes");
const app = express();

connectDB();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// looking at another project I built I noticed the use argument was pointing at the routes folder instead of a specific one.
// I need to test this out and see.
app.use("/spotify/v1", spotifyRoute);

app.listen(PORT, () => {
  console.log("Server is up");
});