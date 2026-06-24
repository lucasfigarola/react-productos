import { createContext, useContext, useState } from "react";
import type { AuthContextType, LoginData, User } from "../types/auth";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const fakeUser = {
  id: 1,
  name: "Juan Pablo",
  email: "juan@gmail.com",
  password: "123456",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function login(data: LoginData): boolean {
    if (data.email === fakeUser.email && data.password === fakeUser.password) {
      const loggedUser: User = {
        id: fakeUser.id,
        name: fakeUser.name,
        email: fakeUser.email,
      };

      setUser(loggedUser);
      return true;
    }

    return false;
  }

  function logout() {
    setUser(null);
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: user !== null,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }

  return context;
}
