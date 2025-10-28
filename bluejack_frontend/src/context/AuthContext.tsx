import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserFromToken, getRoleFromToken } from "@/utils/authUtils";

interface AuthContextType {
  username: string;
  role: string;
  setAuth: (username: string, role: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    setUsername(getUserFromToken(token));
    setRole(getRoleFromToken(token));
  }, []);

  const setAuth = (username: string, role: string) => {
    setUsername(username);
    setRole(role);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    setUsername("");
    setRole("");
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ username, role, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};