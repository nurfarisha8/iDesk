import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary navigation until FastAPI authentication is connected
    console.log("Login:", { email, password });

    navigate("/dashboard");
  };

  const handleGoogleLogin = () => {
    // Firebase Google authentication will be connected later
    alert("Google Login will be connected with Firebase.");
  };

  return (
    <main className="auth-container">

      <form className="auth-card" onSubmit={handleSubmit}>

        {/* iDesk Logo and Branding */}
        <div className="auth-brand">
          <h1>i<span>Desk</span></h1>
          <p>Study Smarter. Stay Focused.</p>
        </div>

        {/* Welcome Message */}
        <h2>Welcome Back</h2>

        <p className="subtitle">
          Log in to continue your learning journey
        </p>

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
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {/* Sign In */}
        <button type="submit">
          Sign In →
        </button>

        {/* Divider */}
        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        {/* Google Login */}
        <button
          type="button"
          className="google-button"
          onClick={handleGoogleLogin}
        >
          🌐 Continue with Google
        </button>

        {/* Register */}
        <p className="switch">
          Don't have an account?
          <Link to="/register">Register here</Link>
        </p>

      </form>

    </main>
  );
}

export default Login;

