import { useState } from "react";
import api from "../utils/api";
import { AuthContext } from "./auth-context";

const getStoredUser = () => {
  const storedUser = localStorage.getItem("nn_user");
  return storedUser ? JSON.parse(storedUser) : null;
};

export function AuthProvider({ children }) {
  // Lazy initializers read localStorage synchronously on first render,
  // so no effect + setState is needed to restore the session.
  const [user, setUser] = useState(getStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem("nn_token"));

  const persistSession = (nextToken, nextUser) => {
    localStorage.setItem("nn_token", nextToken);
    localStorage.setItem("nn_user", JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = async (email, password) => {
    const data = await api.post("/auth/login", { email, password });
    persistSession(data.token, data.user);
    return data.user;
  };

  const signup = async ({ name, email, phone, password }) => {
    const data = await api.post("/auth/signup", {
      name,
      email,
      phone,
      password,
    });
    persistSession(data.token, data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("nn_token");
    localStorage.removeItem("nn_user");
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
