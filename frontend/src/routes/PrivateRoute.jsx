import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("authToken");

  // If token exists → allow access
  // If not → redirect to login
  return token ? children : <Navigate to="/login" replace />;
}
