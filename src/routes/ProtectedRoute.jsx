import { Navigate } from "react-router-dom";

function ProtectedRoute({ allowedRole, children }) {
  const role = localStorage.getItem("role");

  if (!role) {
    // Not logged in
    return <Navigate to="/login" />;
  }

  if (role !== allowedRole) {
    // Wrong role
    return <Navigate to="/login" />;
  }

  // Correct role → allow access
  return children;
}

export default ProtectedRoute;
