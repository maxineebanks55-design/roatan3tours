import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/adminpanel/login" replace />;
  }
  return children;
}
