import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import VerifyOTP from "../pages/VerifyOTP";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Assessment from "../pages/Assessment";
import Result from "../pages/Result";
import Jobs from "../pages/Jobs";
import Interview from "../pages/Interview";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/verify-otp"
        element={<VerifyOTP />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />
      <Route 
        path="/profile"
        element={<Profile />}
      />
      <Route
        path="/assessment"
        element={<Assessment />}
      />
      <Route
        path="/result"
        element={<Result />}
      />

      <Route path="/jobs" element={<Jobs />} />
      <Route path="/interview" element={<Interview />}/>

      
    </Routes>
  );
}

export default AppRoutes;