import React, { useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import "./styles/global.css";

function Router() {
  const { user } = useAuth();
  const path = window.location.pathname;

  useEffect(() => {
    if (user && (path === "/login" || path === "/signup" || path === "/")) {
      window.location.href = "/dashboard";
    } else if (!user && path === "/dashboard") {
      window.location.href = "/login";
    } else if (path === "/") {
      window.location.href = "/login";
    }
  }, [user, path]);

  if (path === "/signup") {
    return <Signup />;
  }

  if (path === "/dashboard") {
    return (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    );
  }

  return <Login />;
}

function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}

export default App;
