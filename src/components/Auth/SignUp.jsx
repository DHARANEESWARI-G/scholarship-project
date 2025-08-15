import React, { useState } from "react";
import { jwtDecode } from "jwt-decode"; // Import jwt-decode
import '../AuthOverlay/AuthOverlay.css';

const SignUp = ({ onAuthResult, onStartLoading }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    onStartLoading(); // Notify AuthOverlay that loading has started

    if (!email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.msg || "Sign-up failed");
      }

      // Store the token in localStorage
      localStorage.setItem("token", data.token);

      // Decode the token to get the user's role
      const decodedToken = jwtDecode(data.token);
      const role = decodedToken.role;

      // Notify AuthOverlay of success and pass the role
      onAuthResult({ success: true, role });
    } catch (error) {
      setError(error.message);
      onAuthResult({ success: false, message: error.message }); // Notify AuthOverlay of failure
    }
  };

  return (
    <div>
      <h1>Sign Up</h1>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;