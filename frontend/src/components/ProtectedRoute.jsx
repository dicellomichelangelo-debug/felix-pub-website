import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../api/adminApi";

function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/admin/login" replace />;
}

export default ProtectedRoute;
