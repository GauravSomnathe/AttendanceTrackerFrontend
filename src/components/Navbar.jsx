import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white shadow-md">
      <div className="font-bold text-lg">Attendance Tracker</div>
      
      <div className="flex space-x-4">
        {user?.role === "employee" && (
          <>
            <Link to="/dashboard" className="hover:text-blue-400 transition">Dashboard</Link>
            <Link to="/apply-leave" className="hover:text-blue-400 transition">Apply Leave</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link to="/admin" className="hover:text-blue-400 transition">Admin Dashboard</Link>
          </>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
