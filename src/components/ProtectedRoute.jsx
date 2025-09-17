import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token) return <Navigate to="/" replace />;

  if (role && user?.role !== role) {
    return <h2 className="text-red-500">🚫 Forbidden</h2>;
  }

  return children;
};

export default ProtectedRoute;
