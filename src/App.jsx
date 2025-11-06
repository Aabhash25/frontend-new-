import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Signup from "./pages/SignUp";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboaard";
import EstimatorDashboard from "./pages/EstimatorDashboard";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/estimator-dashboard" element={<EstimatorDashboard />} />
      </Routes>
    </>
  );
}

export default App;
