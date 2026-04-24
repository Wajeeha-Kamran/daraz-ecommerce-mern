import React, { createContext, useEffect, useMemo, useState } from "react";
import api, { setAuthToken } from "../services/api";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      const raw = localStorage.getItem("user");
      if (raw) setUser(JSON.parse(raw));
    } else {
      setAuthToken("");
      setUser(null);
    }
  }, [token]);

  const value = useMemo(() => ({
    user,
    token,
    isLoggedIn: !!token,
    async signup(payload) {
      const { data } = await api.post("/api/auth/signup", payload);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    },
    async login(payload) {
      const { data } = await api.post("/api/auth/login", payload);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    },
    async socialLogin(payload) {
      const { data } = await api.post("/api/auth/social", payload);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    },
    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken("");
      setUser(null);
    }
  }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
