import { useState, useEffect } from "react";
import API from "../services/api";
import "../styles/DoctorDashboard.css";

function DoctorDashboard() {
  const [activeSection, setActiveSection] = useState("profile");
  const [selectedBlood, setSelectedBlood] = useState("");
  const [donors, setDonors] = useState([]);
  const [history, setHistory] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const doctorId = user?.id;

  // If not logged in
  if (!user) {
    return <h2>Please login first</h2>;
  }

  useEffect(() => {
    if (doctorId) {
      fetchDonors();
      fetchHistory();
    }
  }, [doctorId]);

  const fetchDonors = async () => {
    try {
      const response = await API.get("/donor/all");
      setDonors(response.data);
    } catch (error) {
      console.error("Error fetching donors", error);
    }
  };

  const filterDonors = async (blood) => {
    try {
      if (blood === "") {
        fetchDonors();
      } else {
        const response = await API.get(
          `/donor/filter?bloodType=${blood}`
        );
        setDonors(response.data);
      }
    } catch (error) {
      console.error("Error filtering donors", error);
    }
  };

  const sendRequest = async (donorId) => {
    try {
      await API.post(
        `/request/send?doctorId=${doctorId}&donorId=${donorId}`
      );
      alert("Request Sent Successfully!");
      fetchHistory();
    } catch (error) {
      console.error("Error sending request", error);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await API.get(
        `/request/doctor/${doctorId}`
      );
      setHistory(response.data);
    } catch (error) {
      console.error("Error fetching history", error);
    }
  };

  return (
    <div className="dashboard-container">

      <div className="sidebar">
        <h3>Doctor Panel</h3>
        <ul>
          <li onClick={() => setActiveSection("profile")}>Profile</li>
          <li onClick={() => setActiveSection("history")}>History</li>
          <li onClick={() => setActiveSection("create")}>Create Request</li>
        </ul>
      </div>

      <div className="main-content">

        {activeSection === "profile" && (
          <div className="profile-section">
            <h2>👤 Doctor Profile</h2>
            <p><strong>ID:</strong> {doctorId}</p>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Hospital:</strong> {user.hospitalName}</p>
          </div>
        )}

        {activeSection === "history" && (
          <div>
            <h2>📜 Request History</h2>
            <table className="history-table">
              <thead>
                <tr>
                  <th>Donor Name</th>
                  <th>Blood Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((req) => (
                  <tr key={req.id}>
                    <td>{req.donor?.name}</td>
                    <td>{req.donor?.bloodType}</td>
                    <td>{req.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeSection === "create" && (
          <div>
            <h2>🩸 Create New Request</h2>

            <div className="filter-section">
              <label>Filter by Blood Group:</label>
              <select
                value={selectedBlood}
                onChange={(e) => {
                  setSelectedBlood(e.target.value);
                  filterDonors(e.target.value);
                }}
              >
                <option value="">All</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="O+">O+</option>
                <option value="AB+">AB+</option>
              </select>
            </div>

            <table className="donor-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Blood Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donors.map((donor) => (
                  <tr key={donor.id}>
                    <td>{donor.name}</td>
                    <td>{donor.age}</td>
                    <td>{donor.bloodType}</td>
                    <td>
                      <button
                        className="request-btn"
                        onClick={() => sendRequest(donor.id)}
                      >
                        Send Request
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default DoctorDashboard;