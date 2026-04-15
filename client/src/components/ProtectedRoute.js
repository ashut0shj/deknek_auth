import React from "react";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    window.location.href = "/login";
    return null;
  }

  return children;
}

export default ProtectedRoute;
