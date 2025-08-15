import React, { useEffect, useState } from "react";
import Login from "../Auth/Login";
import SignUp from "../Auth/SignUp";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./AuthOverlay.css"; // Ensure you have this CSS file for styling

const AuthOverlay = ({ mode = "login", closeOverlay }) => {
  const [currentMode, setCurrentMode] = useState(mode);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        // Decode the token to get the user's role
        const decodedToken = jwtDecode(token);
        const role = decodedToken.role;

        // Redirect based on role
        //navigate(role === "admin" ? "/admin-home" : "/student-home");
      } catch (err) {
        console.error("Invalid token:", err);
        localStorage.removeItem("token"); // Clear invalid token
      }
    }
  }, [navigate]);

  const handleAuthResult = (result) => {
    if (result.success) {
      closeOverlay(); // Close the overlay
      navigate(result.role === "admin" ? "/admin-home" : "/student-home"); // Redirect based on role
    } else {
      setError(result.message); // Display error message
    }
    setLoading(false); // Stop loading
  };

  const handleStartLoading = () => {
    setLoading(true); // Start loading
    setError(""); // Clear any previous errors
  };

  // Clear error when switching between login and signup
  useEffect(() => {
    setError("");
  }, [currentMode]);

  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="close-button" onClick={closeOverlay}>
          ×
        </button>
        {loading && <div className="loading-spinner">Loading...</div>}
        {error && <div className="error-message">{error}</div>}

        {currentMode === "login" ? (
          <Login
            onAuthResult={handleAuthResult}
            onStartLoading={handleStartLoading}
          />
        ) : (
          <SignUp
            onAuthResult={handleAuthResult}
            onStartLoading={handleStartLoading}
          />
        )}

        <div className="auth-toggle">
          {currentMode === "login" ? (
            <p>
              Don't have an account?{" "}
              <button onClick={() => setCurrentMode("signup")}>Sign Up</button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button onClick={() => setCurrentMode("login")}>Login</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthOverlay;