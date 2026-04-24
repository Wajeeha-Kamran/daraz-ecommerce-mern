import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const auth = useContext(AuthContext);
  if (!auth.isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}
