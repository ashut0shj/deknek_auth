const { saveUser, getUserById, listAllUsers } = require("../services/firestoreService");
const { logEvent } = require("../utils/logger");

async function syncUser(req, res) {
  const { uid, name, email, photoUrl } = req.body;

  if (!uid || !email) {
    logEvent("SYNC_FAILED", email || "", "Missing uid or email");
    return res.status(400).json({ error: "uid and email are required." });
  }

  try {
    const user = await saveUser({ uid, name, email, photoUrl });
    res.json({ success: true, user });
  } catch (err) {
    logEvent("SYNC_ERROR", email, err.message);
    res.status(500).json({ error: "Failed to sync user." });
  }
}

async function getMe(req, res) {
  const uid = req.user.uid;

  try {
    const user = await getUserById(uid);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    res.json({ user });
  } catch (err) {
    logEvent("GET_ME_ERROR", req.user.email || "", err.message);
    res.status(500).json({ error: "Failed to fetch user." });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await listAllUsers();
    res.json({ users });
  } catch (err) {
    logEvent("GET_USERS_ERROR", req.user.email || "", err.message);
    res.status(500).json({ error: "Failed to fetch users." });
  }
}

module.exports = { syncUser, getMe, getAllUsers };
