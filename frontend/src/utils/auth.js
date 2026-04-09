const STORAGE_KEY = "skill14User";

export const API_BASE_URL = "http://localhost:8080/api/users";

export function storeUserSession(user) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      id: user.id,
      username: user.username,
    })
  );
}

export function getStoredUser() {
  const rawUser = localStorage.getItem(STORAGE_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function clearUserSession() {
  localStorage.removeItem(STORAGE_KEY);
}
