import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Assessment from "./pages/Assessment";
import Result from "./pages/Result";
import Jobs from "./pages/Jobs";
import Interview from "./pages/Interview";
import Admin from "./pages/Admin";
import VerifyOTP from "./pages/VerifyOTP";

function App() {

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/profile" element={<Profile/>}/>
<Route path="/assessment" element={<Assessment/>}/>
<Route path="/result" element={<Result/>}/>
<Route path="/jobs" element={<Jobs/>}/>
<Route path="/interview" element={<Interview />}/>
<Route path="/admin" element={<Admin/>}/>
<Route path="/verify-otp" element={<VerifyOTP />}/>
</Routes>

</BrowserRouter>

);

}

export default App;