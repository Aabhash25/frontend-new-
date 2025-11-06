import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="mt-16">
        {" "}
        {/* space to prevent content overlap with fixed navbar */}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/"
            element={
              <h1 className="text-center mt-10 text-2xl">Welcome to MyApp</h1>
            }
          />
        </Routes>
      </div>
    </>
  );
};

export default App;
