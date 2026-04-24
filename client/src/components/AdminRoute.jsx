import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function AdminRoute({ children }) {
  const auth = useContext(AuthContext);
  if (!auth.isLoggedIn) return <Navigate to="/login" replace />;
  if (auth.user?.role !== "admin") return <Navigate to="/" replace />;
  return children;
}
