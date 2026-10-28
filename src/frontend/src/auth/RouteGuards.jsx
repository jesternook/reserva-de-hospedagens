import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth";

export function RequireAuth() {
  const { autenticado } = useAuth();
  const location = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ de: location.pathname }} />;
  }
  return <Outlet />;
}

export function SomenteVisitante() {
  const { autenticado } = useAuth();
  if (autenticado) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
