// ----------------- SERVER MAIN ----------------->
// establish the server app here

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { spotifyRoute } = require("./routes");
const app = express();

connectDB();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// Set the client side connection because "localhost can be rejected by browsers exchanging cookies"
app.use(cors({ origin: "http://127.0.0.1:5173", credentials: true })); 

app.use("/spotify/v1", spotifyRoute);

app.listen(PORT, () => {
  console.log("Server is up");
});