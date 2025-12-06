import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("atm_user")) || null;
    } catch { return null; }
  });
  const [isAuthenticated, setIsAuthenticated] = useState(!!user);
  const API = "http://localhost:7000";

  // login via json-server: GET /users?username=x&password=y
  const login = async (username, password) => {
    try {
      const res = await axios.get(`${API}/users`, {
        params: { username, password }
      });
      if (res.data && res.data.length > 0) {
        const found = res.data[0];
        setUser({ id: found.id, username: found.username, name: found.name });
        setIsAuthenticated(true);
        localStorage.setItem("atm_user", JSON.stringify({ id: found.id, username: found.username, name: found.name }));
        return { success: true };
      } else {
        return { success: false, message: "Invalid credentials" };
      }
    } catch (err) {
      console.error("Login error", err);
      return { success: false, message: "Server error" };
    }
  };

  const register = async ({ username, password, name }) => {
    try {
      // check existing
      const exist = await axios.get(`${API}/users`, { params: { username } });
      if (exist.data && exist.data.length > 0) {
        return { success: false, message: "Username already taken" };
      }
      const res = await axios.post(`${API}/users`, { username, password, name });
      const created = res.data;
      setUser({ id: created.id, username: created.username, name: created.name });
      setIsAuthenticated(true);
      localStorage.setItem("atm_user", JSON.stringify({ id: created.id, username: created.username, name: created.name }));
      return { success: true };
    } catch (err) {
      console.error("Register error", err);
      return { success: false, message: "Server error" };
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("atm_user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
