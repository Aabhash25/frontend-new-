import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md flex justify-between">
      <div className="text-xl font-bold">
        <Link to="/">MyApp</Link>
      </div>
      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>
        <Link to="/login" className="hover:text-gray-200">
          Login
        </Link>
        <Link to="/signup" className="hover:text-gray-200">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}
