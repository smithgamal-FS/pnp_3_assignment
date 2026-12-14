// ----------------- API ----------------->
// this will connect to the server and request access, it will be redirected Spotify to login, after login it will receive a jwt token to store locally from json data.
// Also I can make the search request here too and any other functionality for the front end
import axios from "axios";

const token = await axios.get(
    "http://localhost:3001/spotify/v1/status", {withCredentials: true}
)
const siteSearch = await fetch(
    `http://localhost:3001/spotify/v1/search?q=${encodeURIComponent(query)}&type=track,artist,album,playlist,podcast`,
    { credentials: "include" }
)


// Place the UseEffect call here that can be exported to the top of each page to call for token status

module.exports = {token}