import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registration.css";

const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    submissionDate: new Date().toISOString().split("T")[0],
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {

      const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to register!");
      return;
    }

      const response = await fetch("http://localhost:5000/api/application/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email
        }),
      });
      // Always parse the response first
    const responseData = await response.json();
    console.log("Full response:", responseData);
  
      if (!response.ok) {
      if (data.message.includes("already have an application")) {
        // Special handling for duplicate applications
        const shouldContinue = confirm("You already applied. View your application?");
        if (shouldContinue) {
          navigate('/status');
        }
        return;
      }
      throw new Error(data.message || "Registration failed");
    }

    alert("Registration successful!");
    setFormData({ 
      name: "", 
      email: "", 
      submissionDate: new Date().toISOString().split("T")[0] 
    });
    navigate('/document'); // Proceed to document upload

  } catch (error) {
    //console.error("Registration error:", error);
    alert(error.message);
  }
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProceed = () => {
    setShowSuccessModal(false);
    navigate('/document');
  };

  const handleLater = () => {
    setShowSuccessModal(false);
    navigate('/student-home');
  };

  return (
    <div className="registration-container">
      <h1 className="registration-title">Registration</h1>
      <div className="title-line"></div>

      <form className="registration-form" onSubmit={handleSubmit}>
        <h2 className="section-title">Personal Information</h2>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="success-modal">
            <h3>Successfully Registered!</h3>
            <p>Now upload your documents to complete the application process.</p>
            <div className="modal-buttons">
              <button onClick={handleProceed} className="proceed-btn">
                Proceed to Upload
              </button>
              <button onClick={handleLater} className="later-btn">
                Upload Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Registration;