import React, { useState } from "react";

const AuthForm = ({ isLogin, onAuthSuccess }) => {
  // ✅ Define state variables
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isLogin
      ? "http://localhost:5000/api/auth/login"
      : "http://localhost:5000/api/auth/register";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }), // ✅ use defined variables
      });

      const data = await response.json();
      console.log("Server response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      localStorage.setItem("token", data.token);
      onAuthSuccess(); // Redirect or update state after login/signup
    } catch (err) {
      console.error("❌ Auth Error:", err.message);
      setError("Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "SIGN IN" : "CREATE ACCESS"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} // ✅ update email
          required
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)} // ✅ update password
          required
        />
        <button type="submit">{isLogin ? "LOGIN" : "REGISTER"}</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default AuthForm;
