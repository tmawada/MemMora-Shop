export function getUserFromToken(token?: string | null) {
  token = token ?? localStorage.getItem("jwt");
  if (!token) return "";
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.username || "";
  } catch {
    return "";
  }
}

export function getRoleFromToken(token?: string | null) {
  token = token ?? localStorage.getItem("jwt");
  if (!token) return "";
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role || "";
  } catch {
    return "";
  }
}

export function getUserIdFromToken(token?: string | null) {
  token = token ?? localStorage.getItem("jwt");
  if (!token) return "";
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.sub || "";
  } catch {
    return "";
  }
}

export function getUserEmailFromToken(token?: string | null) {
  token = token ?? localStorage.getItem("jwt");
  if (!token) return "";
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.email || "";
  } catch {
    return "";
  }
}