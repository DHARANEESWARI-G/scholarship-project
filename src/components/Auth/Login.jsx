import React, { useState } from "react";
import { jwtDecode } from "jwt-decode"; // Import jwt-decode
import "../AuthOverlay/AuthOverlay.css";



const Login = ({ onAuthResult, onStartLoading }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    onStartLoading(); // Notify AuthOverlay that loading has started

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.msg || "Login failed");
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
      <h1>Login</h1>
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
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;