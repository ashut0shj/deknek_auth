import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllUsers, getActivityLogs } from "../services/api";

function Dashboard() {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  const [logs, setLogs] = useState([]);
  const [loadingLogs, setLoadingLogs] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [usersData, logsData] = await Promise.all([
          getAllUsers(user),
          getActivityLogs(user),
        ]);
        
        if (usersData && Array.isArray(usersData.users)) {
          setUsers(usersData.users);
        }
        if (logsData && Array.isArray(logsData.logs)) {
          setLogs(logsData.logs);
        }
      } catch (err) {
        console.error("Failed to fetch data:", err);
      }
      setLoadingUsers(false);
      setLoadingLogs(false);
    }
    fetchData();
  }, [user]);

  async function handleLogout() {
    await logout();
    window.location.href = "/login";
  }

  function getInitial(name, email) {
    if (name && name.length > 0) {
      return name[0];
    }
    if (email && email.length > 0) {
      return email[0];
    }
    return "?";
  }

  return (
    <div className="dashboard">
      <div className="topbar">
        <div className="topbar-brand">auth<span>_</span>app</div>
        <div className="topbar-right">
          <span className="topbar-user">{user.email}</span>
          <button className="btn-logout" onClick={handleLogout}>logout</button>
        </div>
      </div>

      <div className="dashboard-body">
        <div className="user-card">
          <div className="user-card-label">current session</div>

          <div className="user-avatar">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName} referrerPolicy="no-referrer" />
            ) : (
              <span className="user-avatar-fallback">
                {getInitial(user.displayName, user.email)}
              </span>
            )}
          </div>

          <div className="user-name">{user.displayName || "—"}</div>
          <div className="user-email">{user.email}</div>
          <div className="user-badge">authenticated</div>
        </div>

        <div className="main-content">
          <div className="users-panel">
            <div className="users-panel-header">
              <span className="users-panel-title">registered users</span>
              {!loadingUsers && <span className="users-count">{users.length}</span>}
            </div>

            {loadingUsers ? (
              <div className="loading-state">
                <span className="dot-pulse">fetching</span>
              </div>
            ) : (
              <ul className="users-list">
                {users.map((u) => (
                  <li className="user-row" key={u.uid}>
                    <div className="user-row-avatar">
                      {u.photoUrl ? (
                        <img src={u.photoUrl} alt={u.name} referrerPolicy="no-referrer" />
                      ) : (
                        <span className="user-row-avatar-letter">
                          {getInitial(u.name, u.email)}
                        </span>
                      )}
                    </div>
                    <div className="user-row-info">
                      <div className="user-row-name">{u.name || "—"}</div>
                    </div>
                    {u.uid === user.uid && <span className="you-tag">You</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="logs-panel">
            <div className="users-panel-header">
              <span className="users-panel-title">recent activity</span>
            </div>

            {loadingLogs ? (
              <div className="loading-state">
                <span className="dot-pulse">fetching</span>
              </div>
            ) : (
              <ul className="logs-list">
                {logs.length === 0 ? (
                  <li className="no-logs">No activity recorded yet.</li>
                ) : (
                  logs.map((log) => (
                    <li className="log-row" key={log.id}>
                      <div className="log-time">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div className="log-content">
                        <span className="log-type">{log.eventType}</span>
                        <span className="log-email">{log.email}</span>
                        <div className="log-detail">{log.detail}</div>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
