import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn, configKey } = useAuth();

  if (!isLoggedIn || !configKey) {
    return <Navigate to="/" />;
  }

  return children;
}
