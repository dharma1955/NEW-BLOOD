import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";   
import DoctorDashboard from "./pages/DoctorDashboard";
import DonorDashboard from "./pages/DonorDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
         <Route path="/donor-dashboard" element={<DonorDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;