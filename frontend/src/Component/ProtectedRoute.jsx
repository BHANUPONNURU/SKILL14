import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser } from "../utils/auth";

function ProtectedRoute() {
  return getStoredUser() ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
