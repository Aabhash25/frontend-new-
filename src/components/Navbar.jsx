import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { logout } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const [role, setRole] = useState(localStorage.getItem("role"));

  // Update role whenever localStorage changes (login/logout)
  useEffect(() => {
    const handleStorageChange = () => setRole(localStorage.getItem("role"));
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Optional: also listen to login in same tab
  useEffect(() => {
    const interval = setInterval(() => {
      const currentRole = localStorage.getItem("role");
      if (currentRole !== role) setRole(currentRole);
    }, 500);

    return () => clearInterval(interval);
  }, [role]);

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
      <div className="text-xl font-bold">
        <Link to="/">MyApp</Link>
      </div>
      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>

        {!role && (
          <>
            <Link to="/login" className="hover:text-gray-200">
              Login
            </Link>
            <Link to="/signup" className="hover:text-gray-200">
              Sign Up
            </Link>
          </>
        )}

        {role && (
          <button
            onClick={() => logout(navigate)}
            className="hover:text-gray-200 bg-red-500 px-3 py-1 rounded-md hover:bg-red-600 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
