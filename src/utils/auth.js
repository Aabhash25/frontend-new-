// utils/auth.js
export const logout = (navigate) => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("role");
  navigate("/login");
};

// Get role helper
export const getRole = () => localStorage.getItem("role");
