import { Navigate } from "react-router-dom";
import type { ReactElement } from "react";

const ProtectedRoute = ({ children }: { children: ReactElement }) => {
  const isAuthenticated = true; // fake auth for now

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
