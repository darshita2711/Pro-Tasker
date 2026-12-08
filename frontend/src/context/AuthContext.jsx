
import { createContext, useContext, useEffect, useState } from "react";

import { getMe } from "../services/api";

// Create the authentication context
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Get the saved token when the app starts
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load the logged-in user's profile
  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const result = await getMe(token);
        setUser(result.user || result);
      } catch (error) {
        console.error("Unable to load user:", error);
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [token]);


  // Save token after successful login
  function login(newToken) {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  // Remove token when user logs out
  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setUser,
        login,
        logout,
        loading,
        isAuthenticated: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication data
export function useAuth() {
  return useContext(AuthContext);
}
