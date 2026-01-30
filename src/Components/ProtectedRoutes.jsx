import React from "react";
import { Navigate } from "react-router-dom";
import { getUserFromToken } from "../api/auth";

function ProtectedRoute({ children }) {
  // Get token from localStorage
  const token = localStorage.getItem("token");

  // If token is not found → redirect to login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // If token exists → render the child component
  return children;
}

export default ProtectedRoute;
