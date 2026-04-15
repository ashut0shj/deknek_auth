const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth");
const { getLogs } = require("../services/firestoreService");

router.get("/", verifyToken, async (req, res) => {
  try {
    const logs = await getLogs(50); // Get last 50 logs
    res.json({ logs });
  } catch (err) {
    console.error("Failed to fetch logs:", err);
    res.status(500).json({ error: "Failed to fetch activity logs." });
  }
});

router.post("/public", async (req, res) => {
  const { eventType, email, detail } = req.body;
  try {
    const { logEventToDb } = require("../services/firestoreService");
    await logEventToDb({ eventType, email, detail });
    res.json({ success: true });
  } catch (err) {
    console.error("Failed to save public log:", err);
    res.status(500).json({ error: "Failed to save log." });
  }
});

module.exports = router;
