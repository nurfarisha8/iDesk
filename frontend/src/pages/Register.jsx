
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check password
    if (password !== confirm) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");

    // TEMPORARY: Frontend demonstration only.
    // Actual account registration requires backend/Firebase.
    navigate("/login", {
      state: {
        message: "Registration form completed. Please connect account registration before using real accounts."
      }
    });
  };

  return (
    <main className="auth-container">

      <form className="auth-card" onSubmit={handleSubmit}>

        {/* iDesk Branding */}
        <div className="auth-brand">
          <h1>i<span>Desk</span></h1>
          <p>Study Smarter. Stay Focused.</p>
        </div>

        {/* Welcome Message */}
        <h2>Create Account</h2>

        <p className="subtitle">
          Join iDesk and start your learning journey
        </p>

        {/* Name */}
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />

        {/* Email */}
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        {/* Password */}
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          minLength={6}
          required
        />

        {/* Confirm Password */}
        <label htmlFor="confirm">Confirm Password</label>
        <input
          id="confirm"
          type="password"
          placeholder="Confirm your password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="new-password"
          required
        />

        {/* Error */}
        {error && <p className="error">{error}</p>}

        {/* Register Button */}
        <button type="submit">
          Create Account →
        </button>

        {/* Login Link */}
        <p className="switch">
          Already have an account?
          <Link to="/login">Log In</Link>
        </p>

      </form>

    </main>
  );
}

export default Register;
