import { Navigate } from "react-router-dom";

function RoleProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const token =
    localStorage.getItem(
      "token"
    );

  const userData =
    localStorage.getItem(
      "user"
    );

  const user = userData
    ? JSON.parse(userData)
    : null;

  // Not Logged In
  if (!token || !user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // Role Not Allowed
  if (
    !allowedRoles.includes(
      user.role
    )
  ) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return children;
}

export default RoleProtectedRoute;