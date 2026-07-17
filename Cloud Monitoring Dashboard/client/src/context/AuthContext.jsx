import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("cmd_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (credentials) => {
    if (credentials.username === "admin" && credentials.password === "admin123") {
      const userData = { username: "admin", role: "Administrator", avatar: "AD" };
      setUser(userData);
      localStorage.setItem("cmd_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("cmd_user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
