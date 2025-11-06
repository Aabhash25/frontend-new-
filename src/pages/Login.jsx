import { useState } from "react";
import { useLoginMutation } from "../features/auth/authApi";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await login(form).unwrap();
      console.log("Login success:", data);

      // Save token
      localStorage.setItem("access_token", data.token.access);
      localStorage.setItem("refresh_token", data.token.refresh);

      // Role-based redirection
      const role = data.user.role;
      localStorage.setItem("role", role);

      if (role === "user") navigate("/user-dashboard");
      else if (role === "estimator") navigate("/estimator-dashboard");
      else navigate("/"); // fallback
    } catch (err) {
      console.error("Login error:", err);
      if (err?.data) setErrors(err.data);
      else setErrors({ general: "Login failed. Please try again." });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center">Login</h2>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}

        <button
          type="submit"
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 transition"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>

        {errors.general && (
          <p className="text-red-500 text-sm mt-2">{errors.general}</p>
        )}
      </div>
    </div>
  );
}
