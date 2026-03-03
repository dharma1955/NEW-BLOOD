import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="left-section">
        <h1>🩸 Save Lives Today</h1>
        <p>
          Blood Donor Management System helps doctors quickly connect
          with registered donors in emergency situations.
        </p>
      </div>

      <div className="right-section">
        <div className="home-card">
          <h2>Welcome</h2>
          <p>Select your role to continuee</p>

          <button
            className="doctor-btn"
            onClick={() => navigate("/login/doctor")}
          >
            Login as Doctor
          </button>

          <button
            className="donor-btn"
            onClick={() => navigate("/login/donor")}
          >
            Login as Donor
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;