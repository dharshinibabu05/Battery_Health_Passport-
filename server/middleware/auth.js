const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const header = (req.headers.authorization || '').trim();

    // Check if token starts with "Bearer "
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev_secret_change_me");

    req.user = decoded; // store user info in request
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
