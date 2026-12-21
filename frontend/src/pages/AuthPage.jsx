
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
    location.pathname === "/register" ? "register" : "login"
  );

  const [status, setStatus] = useState("idle");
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

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const later = (fn, ms) => {
    const timer = setTimeout(fn, ms);
    timers.current.push(timer);
    return timer;
  };

  const set = (key) => (e) =>
    setForm((previous) => ({
      ...previous,
      [key]: e.target.value,
    }));

  // Detect an existing account that has no saved password.
  const savedEmail = localStorage.getItem("idesk_user_email");
  const savedPassword = localStorage.getItem("idesk_user_password");

  const isLegacyAccount =
    mode === "login" &&
    savedEmail &&
    form.email.trim().toLowerCase() === savedEmail.toLowerCase() &&
    !savedPassword;

  const switchMode = (next) => {
    if (status !== "idle" || next === mode) return;

    setError("");
    setFlipping(true);
    setMode(next);

    setForm((previous) => ({
      ...previous,
      password: "",
      confirm: "",
    }));

    navigate(next === "login" ? "/login" : "/register", {
      replace: true,
    });

    later(() => setFlipping(false), 900);
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");

    const email = form.email.trim();
    const normalizedEmail = email.toLowerCase();

    // REGISTRATION VALIDATION
    if (mode === "register") {
      if (form.password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
      }

      if (form.password !== form.confirm) {
        setError("Passwords do not match.");
        return;
      }

      const existingEmail = localStorage.getItem("idesk_user_email");

      if (
        existingEmail &&
        existingEmail.toLowerCase() === normalizedEmail
      ) {
        setError("This email address is already registered. Please sign in.");
        return;
      }
    }

    // LOGIN VALIDATION
    if (mode === "login") {
      const existingEmail = localStorage.getItem("idesk_user_email");
      const existingPassword = localStorage.getItem("idesk_user_password");

      if (!existingEmail) {
        setError("No registered account found. Please create an account first.");
        return;
      }

      if (normalizedEmail !== existingEmail.toLowerCase()) {
        setError("Incorrect email or password. Please try again.");
        return;
      }

      // ONE-TIME PASSWORD SETUP FOR EXISTING ACCOUNT
      if (!existingPassword) {
        if (form.password.length < 6) {
          setError("Your new password must contain at least 6 characters.");
          return;
        }

        if (form.password !== form.confirm) {
          setError("Passwords do not match.");
          return;
        }

        localStorage.setItem("idesk_user_password", form.password);
      } else {
        // NORMAL LOGIN
        if (form.password !== existingPassword) {
          setError("Incorrect email or password. Please try again.");
          return;
        }
      }
    }

    // CONTINUE AFTER VALIDATION
    setStatus("loading");

    later(() => {
      setStatus("success");
    }, 1300);

    later(() => {
      if (mode === "login") {
        localStorage.setItem("idesk_logged_in", "true");
        navigate("/dashboard");
      } else {
        localStorage.setItem("idesk_user_name", form.name.trim());
        localStorage.setItem("idesk_user_email", email);
        localStorage.setItem("idesk_user_password", form.password);

        setStatus("idle");
        setError("");

        setForm({
          name: "",
          email: "",
          password: "",
          confirm: "",
        });

        setMode("login");
        navigate("/login", { replace: true });
      }
    }, 3000);
  };

  const passwordValid = form.password.length >= 6;

  const passwordsMatch =
    form.confirm.length > 0 && form.password === form.confirm;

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
            {/* SIGN IN */}
            <form
              className="auth-face"
              onSubmit={submit}
              inert={mode !== "login" ? true : undefined}
            >
              <Brand onDark size={34} />

              <h1>
                Welcome <span className="grad">back</span>
              </h1>

              <p className="auth-sub">
                Sign in to your iDesk workspace
              </p>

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

              {isLegacyAccount && (
                <div className="password-requirement">
                  <span className="valid">
                    Set up a password for your existing iDesk account.
                  </span>
                </div>
              )}

              <label className="field" style={{ "--i": 1 }}>
                <span>
                  {isLegacyAccount ? "Create password" : "Password"}
                </span>

                <div className="input">
                  <Lock size={17} />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    minLength={isLegacyAccount ? 6 : undefined}
                    placeholder={
                      isLegacyAccount
                        ? "Create at least 6 characters"
                        : "Enter your password"
                    }
                    value={form.password}
                    onChange={set("password")}
                    autoComplete={
                      isLegacyAccount ? "new-password" : "current-password"
                    }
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

              {isLegacyAccount && (
                <label className="field" style={{ "--i": 2 }}>
                  <span>Confirm new password</span>

                  <div className="input">
                    <Lock size={17} />
                    <input
                      type={showPw ? "text" : "password"}
                      required
                      placeholder="Repeat your new password"
                      value={form.confirm}
                      onChange={set("confirm")}
                      autoComplete="new-password"
                    />
                  </div>

                  {form.confirm.length > 0 && (
                    <div className="password-requirement">
                      <span className={passwordsMatch ? "valid" : "invalid"}>
                        {passwordsMatch
                          ? "✓ Passwords match"
                          : "○ Passwords do not match"}
                      </span>
                    </div>
                  )}
                </label>
              )}

              {!isLegacyAccount && (
                <div className="auth-row">
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
              )}

              {error && <p className="auth-error">{error}</p>}

              <button className="auth-btn" type="submit">
                {isLegacyAccount ? "Set password & sign in" : "Sign in"}
              </button>

              {!isLegacyAccount && (
                <>
                  <div className="auth-or">
                    <span>or continue with</span>
                  </div>

                  <button type="button" className="auth-google">
                    <svg
                      className="google-icon"
                      viewBox="0 0 48 48"
                      width="20"
                      height="20"
                      aria-hidden="true"
                    >
                      <path
                        fill="#4285F4"
                        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.1c-1.8 1.2-4.1 1.9-6.8 1.9-5.2 0-9.6-3.5-11.2-8.2H5.9v5.2A20 20 0 0 0 24 44z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M12.8 27.7a12 12 0 0 1 0-7.5V15H5.9a20 20 0 0 0 0 17.9z"
                      />
                      <path
                        fill="#EA4335"
                        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.9 15l6.9 5.2c1.6-4.7 6-8.1 11.2-8.1z"
                      />
                    </svg>
                    <span>Google</span>
                  </button>
                </>
              )}

              <p className="auth-switch">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("register")}
                >
                  Create one
                </button>
              </p>
            </form>

            {/* CREATE ACCOUNT */}
            <form
              className="auth-face back"
              onSubmit={submit}
              inert={mode !== "register" ? true : undefined}
            >
              <Brand onDark size={34} />

              <h1>
                Create <span className="grad">account</span>
              </h1>

              <p className="auth-sub">
                Join today and get started in a minute
              </p>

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

                <div className="password-requirement">
                  <span className={passwordValid ? "valid" : ""}>
                    {passwordValid ? "✓" : "○"} At least 6 characters
                  </span>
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

                {form.confirm.length > 0 && (
                  <div className="password-requirement">
                    <span className={passwordsMatch ? "valid" : "invalid"}>
                      {passwordsMatch
                        ? "✓ Passwords match"
                        : "○ Passwords do not match"}
                    </span>
                  </div>
                )}
              </label>

              {error && <p className="auth-error">{error}</p>}

              <button className="auth-btn" type="submit">
                Create account
              </button>

              <p className="auth-switch">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                >
                  Sign in
                </button>
              </p>
            </form>
          </div>

          {/* STATUS OVERLAY */}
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

                  <h2>
                    {mode === "login" ? "You’re in" : "Account created"}
                  </h2>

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
