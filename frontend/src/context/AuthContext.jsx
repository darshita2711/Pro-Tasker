
import { createContext, useContext, useState } from "react";

// Create the authentication context
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Get the saved token when the app starts
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  const [user, setUser] = useState(null);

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
