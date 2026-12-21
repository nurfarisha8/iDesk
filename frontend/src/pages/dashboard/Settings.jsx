
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Clock,
  Coffee,
  Bell,
  Camera,
  Save,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";
import "./Settings.css";

export default function Settings() {
  const [name, setName] = useState(
    localStorage.getItem("idesk_user_name") || "Student"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("idesk_user_email") || ""
  );

  const [studyDuration, setStudyDuration] = useState(
    localStorage.getItem("idesk_study_duration") || "25"
  );

  const [breakDuration, setBreakDuration] = useState(
    localStorage.getItem("idesk_break_duration") || "5"
  );

  const [notifications, setNotifications] = useState(
    localStorage.getItem("idesk_notifications") !== "false"
  );

  const [cameraConsent, setCameraConsent] = useState(
    localStorage.getItem("idesk_camera_consent") === "true"
  );

  const [avatar, setAvatar] = useState(
    localStorage.getItem("idesk_avatar") || ""
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const updateProfile = () => {
      setName(localStorage.getItem("idesk_user_name") || "Student");
      setEmail(localStorage.getItem("idesk_user_email") || "");
      setAvatar(localStorage.getItem("idesk_avatar") || "");
    };

    window.addEventListener("idesk-profile-updated", updateProfile);

    return () => {
      window.removeEventListener("idesk-profile-updated", updateProfile);
    };
  }, []);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");

  const handleSave = (e) => {
    e.preventDefault();

    if (
      Number(studyDuration) < 1 ||
      Number(studyDuration) > 180 ||
      Number(breakDuration) < 1 ||
      Number(breakDuration) > 60
    ) {
      alert("Please enter valid study and break durations.");
      return;
    }

    localStorage.setItem("idesk_user_name", name.trim());
    localStorage.setItem("idesk_user_email", email.trim());
    localStorage.setItem("idesk_study_duration", studyDuration);
    localStorage.setItem("idesk_break_duration", breakDuration);
    localStorage.setItem("idesk_notifications", String(notifications));
    localStorage.setItem("idesk_camera_consent", String(cameraConsent));

    window.dispatchEvent(new Event("idesk-profile-updated"));

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Profile and Settings</h1>
          <p>Manage your personal information and study preferences.</p>
        </div>
      </div>

      <section className="settings-card profile-overview">
        <div className="profile-overview-avatar">
          {avatar ? (
            <img src={avatar} alt="Profile" />
          ) : (
            <span>{initials || <User size={34} />}</span>
          )}
        </div>

        <div className="profile-overview-info">
          <span className="profile-overview-label">PROFILE OVERVIEW</span>
          <h2>{name || "Student"}</h2>

          <p>
            <Mail size={15} />
            {email || "No email address added"}
          </p>

          <span className="profile-photo-note">
            <Camera size={14} />
            Update your profile photo using the sidebar.
          </span>
        </div>
      </section>

      <form className="settings-form" onSubmit={handleSave}>
        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Profile Information</h2>
              <p>Update your personal account information.</p>
            </div>
            <User size={21} />
          </div>

          <div className="settings-field">
            <label>Full Name</label>
            <div className="settings-input">
              <User size={18} />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="settings-field">
            <label>Email Address</label>
            <div className="settings-input">
              <Mail size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Study Preferences</h2>
              <p>Customise your study and break durations.</p>
            </div>
            <Clock size={21} />
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Focus Duration (minutes)</label>
              <div className="settings-input">
                <Clock size={18} />
                <input
                  type="number"
                  min="1"
                  max="180"
                  value={studyDuration}
                  onChange={(e) => setStudyDuration(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="settings-field">
              <label>Break Duration (minutes)</label>
              <div className="settings-input">
                <Coffee size={18} />
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={breakDuration}
                  onChange={(e) => setBreakDuration(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Notifications</h2>
              <p>Manage your study reminders and session updates.</p>
            </div>
            <Bell size={21} />
          </div>

          <div className="settings-toggle">
            <div>
              <strong>Enable Notifications</strong>
              <p>Receive study reminders and session updates.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Privacy and Camera</h2>
              <p>Manage webcam monitoring permission.</p>
            </div>
            <ShieldCheck size={21} />
          </div>

          <div className="settings-toggle">
            <div>
              <strong>Webcam Monitoring Consent</strong>
              <p>
                Allow iDesk to use the webcam during study monitoring.
                You can change this preference at any time.
              </p>
            </div>

            <input
              type="checkbox"
              checked={cameraConsent}
              onChange={(e) => setCameraConsent(e.target.checked)}
            />
          </div>
        </section>

        <div className="settings-actions">
          <button type="submit" className="settings-save">
            <Save size={18} />
            Save Changes
          </button>

          {saved && (
            <span className="settings-success">
              <CheckCircle size={17} />
              Changes saved successfully.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
