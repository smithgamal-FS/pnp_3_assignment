// ----------------- SPOTIFY CONTROLLER ------------>
// spotify controller logic here

const login = async (req, res) => {
  res.status(302).redirect("https://spotify.com");
};

module.exports = { login };