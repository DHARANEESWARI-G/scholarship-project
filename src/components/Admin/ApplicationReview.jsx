import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./ApplicationReview.css";

const ApplicationReview = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state?.applicant;

  // If no data is received, redirect back to the Admin page
  if (!userData) {
    navigate("/admin-home");
    return null;
  }

  // Updated ApplicationReview.jsx
const handleDecision = async (decision) => {
  if (window.confirm(`Are you sure you want to ${decision} this application?`)) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `http://localhost:5000/api/application/${userData._id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ status: decision.toLowerCase() })
        }
      );
      
      if (!response.ok) throw new Error('Update failed');
      
      alert(`Application ${decision}!`);
      navigate("/admin");
    } catch (error) {
      alert(error.message);
    }
  }
};

  return (
    <div className="application-review-container">
      <h2>APPLICATION REVIEW</h2>

      <table>
        <tbody>
          <tr>
            <th>Full Name</th>
            <td>{userData.name}</td>
          </tr>
          <tr>
            <th>Email</th>
            <td>{userData.email}</td>
          </tr>
          <tr>
            <th>Application Date</th>
            <td>{userData.applicationDate}</td>
          </tr>
          <tr>
            <th>Status</th>
            <td>{userData.status}</td>
          </tr>
        </tbody>
      </table>

      <div className="action-buttons">
        <button onClick={() => handleDecision("Accepted")} className="accept-button">
          Accept
        </button>
        <button onClick={() => handleDecision("Rejected")} className="reject-button">
          Reject
        </button>
      </div>
    </div>
  );
};

export default ApplicationReview;
