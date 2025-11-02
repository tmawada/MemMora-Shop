import React from "react";
import { Navigate } from "react-router";
import type { ReactNode } from "react";
import UnauthorizedPage from "@/routes/Auth/UnauthorizedPage";
import { useAuth } from "./AuthContext";

/**
 * Minimal JWT checks:
 * - existence
 * - optional expiry check if token is a standard JWT
 *
 * Improve later: verify signature on backend / use refresh token flow.
 */
function isJwtValid(token: string | null) {
  if (!token) return false;

  try {
    const parts = token.split(".");

    if (parts.length !== 3) return false;

    const payload = JSON.parse(atob(parts[1]));

    if (payload.exp && typeof payload.exp === "number") {
      return payload.exp * 1000 > Date.now();
    }
    return true; 
  } 
  catch {
    return false;
  }
}

export function AuthGuard({ children }: { children: ReactNode }) {
  const token = localStorage.getItem("jwt");
  if (!isJwtValid(token)) {
    localStorage.removeItem("jwt");
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export function PublicRoute({ children }: { children: ReactNode }) {
  const token = localStorage.getItem("jwt");
  if (isJwtValid(token)) {
    return <Navigate to="/home-page" replace />;
  }
  return <>{children}</>;
}

export function RootRedirect() {
  const { role } = useAuth();
  const token = localStorage.getItem("jwt");

  if (token) {
    if( role === "user"){
      return <Navigate to="/home-page" replace />;
    }
    else if (role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }
  return <Navigate to="/login" replace />;
}

function getUserRole(token: string | null): string | null {
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role || null;
  } catch {
    return null;
  }
}

export function RoleGuard({ children, allowedRoles }: { children: ReactNode; allowedRoles: string[] }) {
  const token = localStorage.getItem("jwt");
  const role = getUserRole(token);

  if (!token || !role) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(role)){
    return <UnauthorizedPage />
  }
  return <>{children}</>;
}