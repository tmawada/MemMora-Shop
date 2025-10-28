export function getUserFromToken() {

    const token = localStorage.getItem("jwt");
    
    if (!token) return null;

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.username || null;
    } 
    catch {
        return null;
    }
}

// export function 