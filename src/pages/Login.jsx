import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import "../styles/Login.css";

function Login() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (role === "doctor") {
        response = await API.post(
          `/doctor/login?username=${username}&password=${password}`
        );
      } else {
        response = await API.post(
          `/donor/login?username=${username}&password=${password}`
        );
      }

      if (response.data) {
        // Save logged-in user
        localStorage.setItem("user", JSON.stringify(response.data));
        localStorage.setItem("role", role);

        if (role === "doctor") {
          navigate("/doctor-dashboard");
        } else {
          navigate("/donor-dashboard");
        }
      } else {
        alert("Invalid Credentials");
      }

    } catch (error) {
      alert("Login Failed");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{role === "doctor" ? "Doctor Login" : "Donor Login"}</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p className="back-home" onClick={() => navigate("/")}>
          ← Back to Home
        </p>
      </div>
    </div>
  );
}

export default Login;