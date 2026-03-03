import { useState, useEffect } from "react";
import API from "../services/api";
import "../styles/DonorDashboard.css";

function DonorDashboard() {
  const [activeSection, setActiveSection] = useState("profile");
  const [requests, setRequests] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const donorId = user?.id;

  if (!user) {
    return <h2>Please login first</h2>;
  }

  useEffect(() => {
    if (donorId) {
      fetchRequests();
    }
  }, [donorId]);

  const fetchRequests = async () => {
    try {
      const response = await API.get(`/request/donor/${donorId}`);
      setRequests(response.data);
    } catch (error) {
      console.error("Error fetching requests", error);
    }
  };

  const acceptRequest = async (requestId) => {
    try {
      await API.put(`/request/accept/${requestId}`);
      fetchRequests();
    } catch (error) {
      console.error("Error accepting request", error);
    }
  };

  const rejectRequest = async (requestId) => {
    try {
      await API.put(`/request/reject/${requestId}`);
      fetchRequests();
    } catch (error) {
      console.error("Error rejecting request", error);
    }
  };

  return (
    <div className="dashboard-container">

      <div className="sidebar">
        <div onClick={() => setActiveSection("profile")}>
          👤 Profile
        </div>
        <div onClick={() => setActiveSection("new")}>
          📩 New Requests
        </div>
        <div onClick={() => setActiveSection("history")}>
          📜 History
        </div>
      </div>

      <div className="main-content">

        {activeSection === "profile" && (
          <div>
            <h2>Donor Profile</h2>
            <p><strong>ID:</strong> {donorId}</p>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Blood Type:</strong> {user.bloodType}</p>
          </div>
        )}

        {activeSection === "new" && (
          <div>
            <h2>New Requests</h2>
            <table>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests
                  .filter(req => req.status === "PENDING")
                  .map(req => (
                    <tr key={req.id}>
                      <td>{req.doctor?.name}</td>
                      <td>{req.status}</td>
                      <td>
                        <button onClick={() => acceptRequest(req.id)}>
                          Accept
                        </button>
                        <button onClick={() => rejectRequest(req.id)}>
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {activeSection === "history" && (
          <div>
            <h2>Request History</h2>
            <table>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests
                  .filter(req => req.status !== "PENDING")
                  .map(req => (
                    <tr key={req.id}>
                      <td>{req.doctor?.name}</td>
                      <td>{req.status}</td>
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

export default DonorDashboard;