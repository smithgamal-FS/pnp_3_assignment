const { JWT_SECRET } = process.env;
const jwt = require("jsonwebtoken");

// check if there is an authorization code or http cookie with JWT and attach that to the request once verified
const check = (req, res, next) => {
  const sessionToken = req.cookies?.sessionToken;
  const requestCode = req.query.code;

  if (!sessionToken && requestCode) {
    return next();
  }

  if (!sessionToken)
    return res.status(401).json({ message: "No session found" });

  try {
    const decoded = jwt.verify(sessionToken, JWT_SECRET);
    req.sessionToken = decoded;
    return next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid Token" });
  }
};

module.exports = { check };
