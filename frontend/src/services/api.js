const API_URL = import.meta.env.VITE_API_URL;

// Common function to send API requests
async function apiRequest(endpoint, method, data) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
    body: data ? JSON.stringify(data) : undefined,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}

// Register a new user
export function registerUser(userData) {
  return apiRequest("/api/auth/register", "POST", userData);
}

// Login an existing user
export function loginUser(userData) {
  return apiRequest("/api/auth/login", "POST", userData);
}