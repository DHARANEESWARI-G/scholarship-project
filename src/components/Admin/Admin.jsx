import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

// Updated Admin.jsx
const Admin = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch("http://localhost:5000/api/application", {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) throw new Error("Failed to fetch applicants");
        
        const data = await response.json();
        setApplicants(data);
      } catch (error) {
        console.error("Error:", error);
        alert("You need admin privileges to view this page");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  // Navigate to ApplicationReview with applicant data
  const handleViewDetails = (applicant) => {
    navigate("/application-review", { state: { applicant } });
  };

  return (
    <div className="admin-container">
      <h2>Admin Page</h2>
      <table className="applicants-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Application Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {applicants.map((applicant) => (
            <tr key={applicant._id}>
              <td>{applicant._id}</td>
              <td>{applicant.name}</td>
              <td>{applicant.email}</td>
              <td>{new Date(applicant.applicationDate).toLocaleDateString()}</td>
              <td>{applicant.status}</td>
              <td>
                <button
                  className="view-button"
                  onClick={() => handleViewDetails(applicant)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;