import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserFromToken, getRoleFromToken, getUserIdFromToken } from "@/utils/authUtils";

interface AuthContextType {
  userId: string;
  username: string;
  role: string;
  setAuth: (userId: string, username: string, role: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    setUsername(getUserFromToken(token));
    setRole(getRoleFromToken(token));
    setUserId(getUserIdFromToken(token));
  }, []);

  const setAuth = (id: string,username: string, role: string) => {
    setUsername(username);
    setRole(role);
    setUserId(id);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    setUsername("");
    setUserId("");
    setRole("");
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ userId, username, role, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};