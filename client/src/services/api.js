const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

async function getHeaders(user) {
  const token = await user.getIdToken();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function syncUser(user) {
  const headers = await getHeaders(user);
  const res = await fetch(`${BASE_URL}/api/users/sync`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      uid: user.uid,
      name: user.displayName || "",
      email: user.email,
      photoUrl: user.photoURL || "",
    }),
  });
  return res.json();
}

export async function getMe(user) {
  const headers = await getHeaders(user);
  const res = await fetch(`${BASE_URL}/api/users/me`, { headers });
  return res.json();
}

export async function getAllUsers(user) {
  const headers = await getHeaders(user);
  const res = await fetch(`${BASE_URL}/api/users`, { headers });
  return res.json();
}

export async function getActivityLogs(user) {
  const headers = await getHeaders(user);
  const res = await fetch(`${BASE_URL}/api/logs`, { headers });
  return res.json();
}

export async function reportPublicLog(eventType, email, detail) {
  try {
    await fetch(`${BASE_URL}/api/logs/public`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType, email, detail }),
    });
  } catch (err) {
    console.error("Failed to report public log:", err);
  }
}
