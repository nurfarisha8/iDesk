
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, KeyRound, Mail, Send } from "lucide-react";
import FlowBackground from "../components/FlowBackground";
import Brand from "../components/Brand";
import "./AuthPage.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const timers = useRef([]);

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const submit = (e) => {
    e.preventDefault();

    setStatus("loading");

    const timer = setTimeout(() => {
      setStatus("sent");
    }, 1300);

    timers.current.push(timer);
  };

  const resetForm = () => {
    setEmail("");
    setStatus("idle");
  };

  return (
    <div className="auth-page">
      <FlowBackground />

      <div className="auth-stage">
        <Link to="/login" className="auth-back">
          <ArrowLeft size={16} /> Back to sign in
        </Link>

        <div className="auth-wrap">
          <div className="auth-glass" />

          <div className="auth-flip">
            <form className="auth-face" onSubmit={submit}>
              <Brand onDark size={34} />

              <h1>
                Forgot <span className="grad">password?</span>
              </h1>

              <p className="auth-sub">
                Enter your email and we will send you a link to reset it.
              </p>

              <label className="field" style={{ "--i": 0 }}>
                <span>Email address</span>

                <div className="input">
                  <Mail size={17} />

                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
              </label>

              <button
                className="auth-btn"
                type="submit"
                disabled={status === "loading"}
              >
                <Send
                  size={16}
                  style={{ verticalAlign: "-3px", marginRight: 8 }}
                />
                Send reset link
              </button>

              <p className="auth-switch">
                Remembered it?{" "}
                <Link
                  to="/login"
                  style={{ color: "#5eead4", fontWeight: 700 }}
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>

          {status !== "idle" && (
            <div className="auth-overlay">
              {status === "loading" ? (
                <>
                  <div className="spinner">
                    <i />
                  </div>
                  <p>Sending reset link…</p>
                </>
              ) : (
                <>
                  <svg className="tick" viewBox="0 0 52 52">
                    <circle className="tick-c" cx="26" cy="26" r="23" />
                    <path className="tick-p" d="M14 27l8 8 16-17" />
                  </svg>

                  <h2>Check your inbox</h2>

                  <p style={{ textAlign: "center", padding: "0 24px" }}>
                    If this email is registered, a reset link has been sent.
                  </p>

                  <Link
                    to="/login"
                    className="auth-btn"
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 200,
                      textDecoration: "none",
                    }}
                  >
                    <span>
                      <KeyRound
                        size={16}
                        style={{
                          verticalAlign: "-3px",
                          marginRight: 8,
                        }}
                      />
                      Back to sign in
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={resetForm}
                    style={{
                      marginTop: 15,
                      background: "transparent",
                      border: "none",
                      color: "#5eead4",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Try another email
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
