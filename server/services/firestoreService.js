const admin = require("./firebase");

const db = admin.firestore();

async function saveUser(userData) {
  const { uid, name, email, photoUrl } = userData;
  const ref = db.collection("users").doc(uid);
  const snapshot = await ref.get();

  if (!snapshot.exists) {
    await ref.set({
      uid,
      name: name || "",
      email,
      photoUrl: photoUrl || "",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  } else {
    await ref.update({
      name: name || snapshot.data().name || "",
      photoUrl: photoUrl || snapshot.data().photoUrl || "",
    });
  }

  const updated = await ref.get();
  return updated.data();
}

async function getUserById(uid) {
  const ref = db.collection("users").doc(uid);
  const snapshot = await ref.get();
  if (!snapshot.exists) {
    return null;
  }
  return snapshot.data();
}

async function listAllUsers() {
  const snapshot = await db.collection("users").orderBy("createdAt", "desc").get();
  return snapshot.docs.map((doc) => doc.data());
}

async function logEventToDb(eventData) {
  const { eventType, email, detail } = eventData;
  await db.collection("logs").add({
    eventType,
    email: email || "anonymous",
    detail: detail || "",
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
  });
}

async function getLogs(limitCount = 20) {
  const snapshot = await db
    .collection("logs")
    .orderBy("timestamp", "desc")
    .limit(limitCount)
    .get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    timestamp: doc.data().timestamp ? doc.data().timestamp.toDate() : new Date(),
  }));
}

module.exports = { saveUser, getUserById, listAllUsers, logEventToDb, getLogs };
