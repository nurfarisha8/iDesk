import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import FlowBackground from "../components/FlowBackground";
import Brand from "../components/Brand";
import "./AuthPage.css";

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState(
    location.pathname === "/register" ? "register" : "login",
  );
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [flipping, setFlipping] = useState(false);
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const switchMode = (next) => {
    if (status !== "idle" || next === mode) return;
    setError("");
    setFlipping(true);
    setMode(next);
    window.history.replaceState(
      window.history.state,
      "",
      next === "login" ? "/login" : "/register",
    );
    later(() => setFlipping(false), 900);
  };

  const submit = (e) => {
    e.preventDefault();
    if (mode === "register" && form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setStatus("loading");
    later(() => setStatus("success"), 1300);
    later(() => {
      if (mode === "login") {
        navigate("/dashboard");
      } else {
        setStatus("idle");
        switchMode("login");
      }
    }, 3000);
  };

  const flipClass =
    "auth-flip" +
    (mode === "register" ? " is-register" : "") +
    (flipping ? " flipping" : "");

  return (
    <div className="auth-page">
      <FlowBackground />

      <div className="auth-stage">
        <Link to="/" className="auth-back">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="auth-wrap">
          <div className={flipping ? "auth-glass flipping" : "auth-glass"} />

          <div className={flipClass}>
            {/* Sign in */}
            <form
              className="auth-face"
              onSubmit={submit}
              inert={mode !== "login" ? true : undefined}
            >
              <Brand onDark size={34} />
              <h1>
                Welcome <span className="grad">back</span>
              </h1>
              <p className="auth-sub">Sign in to your iDesk workspace</p>

              <label className="field" style={{ "--i": 0 }}>
                <span>Email address</span>
                <div className="input">
                  <Mail size={17} />
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={form.email}
                    onChange={set("email")}
                    autoComplete="email"
                  />
                </div>
              </label>

              <label className="field" style={{ "--i": 1 }}>
                <span>Password</span>
                <div className="input">
                  <Lock size={17} />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={set("password")}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="eye"
                    onClick={() => setShowPw(!showPw)}
                    aria-label="Show or hide password"
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>

              <div className="auth-row">
                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              <button className="auth-btn" type="submit">
                Sign in
              </button>

              <div className="auth-or">
                <span>or continue with</span>
              </div>
              <button type="button" className="auth-google">
                <span className="g">G</span> Google
              </button>

              <p className="auth-switch">
                Don’t have an account?{" "}
                <button type="button" onClick={() => switchMode("register")}>
                  Create one
                </button>
              </p>
            </form>

            {/* Create account */}
            <form
              className="auth-face back"
              onSubmit={submit}
              inert={mode !== "register" ? true : undefined}
            >
              <Brand onDark size={34} />
              <h1>
                Create <span className="grad">account</span>
              </h1>
              <p className="auth-sub">Join today and get started in a minute</p>

              <label className="field" style={{ "--i": 0 }}>
                <span>Full name</span>
                <div className="input">
                  <User size={17} />
                  <input
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={set("name")}
                    autoComplete="name"
                  />
                </div>
              </label>

              <label className="field" style={{ "--i": 1 }}>
                <span>Email address</span>
                <div className="input">
                  <Mail size={17} />
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={form.email}
                    onChange={set("email")}
                    autoComplete="email"
                  />
                </div>
              </label>

              <label className="field" style={{ "--i": 2 }}>
                <span>Password</span>
                <div className="input">
                  <Lock size={17} />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    minLength={6}
                    placeholder="At least 6 characters"
                    value={form.password}
                    onChange={set("password")}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="eye"
                    onClick={() => setShowPw(!showPw)}
                    aria-label="Show or hide password"
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>

              <label className="field" style={{ "--i": 3 }}>
                <span>Confirm password</span>
                <div className="input">
                  <Lock size={17} />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    placeholder="Repeat your password"
                    value={form.confirm}
                    onChange={set("confirm")}
                    autoComplete="new-password"
                  />
                </div>
              </label>

              {error && <p className="auth-error">{error}</p>}

              <button className="auth-btn" type="submit">
                Create account
              </button>

              <p className="auth-switch">
                Already have an account?{" "}
                <button type="button" onClick={() => switchMode("login")}>
                  Sign in
                </button>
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
                  <p>
                    {mode === "login"
                      ? "Signing you in…"
                      : "Creating your account…"}
                  </p>
                </>
              ) : (
                <>
                  <svg className="tick" viewBox="0 0 52 52">
                    <circle className="tick-c" cx="26" cy="26" r="23" />
                    <path className="tick-p" d="M14 27l8 8 16-17" />
                  </svg>
                  <h2>{mode === "login" ? "You’re in" : "Account created"}</h2>
                  <p>
                    {mode === "login"
                      ? "Taking you to your dashboard…"
                      : "Taking you to sign in…"}
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
