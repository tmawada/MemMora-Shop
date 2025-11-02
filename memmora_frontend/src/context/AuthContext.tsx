import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserFromToken, getRoleFromToken, getUserIdFromToken, getUserEmailFromToken } from "@/utils/authUtils";

interface AuthContextType {
  userId: string;
  username: string;
  role: string;
  email: string;
  setAuth: (userId: string, username: string, role: string, email: string) => void;
  updateUserInfo: (updates: { username?: string; email?: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    setUsername(getUserFromToken(token));
    setRole(getRoleFromToken(token));
    setUserId(getUserIdFromToken(token));
    setEmail(getUserEmailFromToken(token));
  }, []);

  const setAuth = (id: string, username: string, role: string, email: string) => {
    setUsername(username);
    setRole(role);
    setUserId(id);
    setEmail(email)
  };

  const updateUserInfo = (updates: { username?: string; email?: string }) => {
    if (updates.username !== undefined) {
      setUsername(updates.username);
    }
    if (updates.email !== undefined) {
      setEmail(updates.email);
    }
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    setUsername("");
    setUserId("");
    setRole("");
    setEmail("");
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ userId, username, role, email, setAuth, updateUserInfo, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};