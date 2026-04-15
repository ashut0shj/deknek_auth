const admin = require("../services/firebase");
const { logEvent } = require("../utils/logger");

async function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    logEvent("AUTH_FAILED", "", "No token provided");
    return res.status(401).json({ error: "Unauthorized. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    logEvent("AUTH_FAILED", "", err.message);
    res.status(401).json({ error: "Unauthorized. Invalid or expired token." });
  }
}

module.exports = { verifyToken };
