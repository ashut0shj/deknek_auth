const { logEventToDb } = require("../services/firestoreService");

async function logEvent(eventType, email, detail) {
  try {
    await logEventToDb({
      eventType,
      email,
      detail: String(detail || ""),
    });
  } catch (err) {
    console.error("Failed to log event to database:", err);
  }
}

module.exports = { logEvent };
