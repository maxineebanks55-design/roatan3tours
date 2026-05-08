import { createContext, useContext, useMemo, useState } from "react";
import { loginAdminPlain } from "../lib/adminAuth";

interface AuthContextShape {
  isAuthenticated: boolean;
  login: (user: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const STORAGE_KEY = "r3s_admin_auth";

const AuthContext = createContext<AuthContextShape | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(STORAGE_KEY) === "1",
  );

  const value = useMemo<AuthContextShape>(
    () => ({
      isAuthenticated,
      login: async (user: string, password: string) => {
        const ok = await loginAdminPlain(user, password);
        setIsAuthenticated(ok);
        if (ok) {
          localStorage.setItem(STORAGE_KEY, "1");
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
        return ok;
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        setIsAuthenticated(false);
      },
    }),
    [isAuthenticated],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
}
