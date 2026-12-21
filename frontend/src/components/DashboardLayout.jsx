
import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  House,
  Timer,
  Camera,
  History,
  Lightbulb,
  ChartColumn,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import "../pages/Dashboard.css";
import "./DashboardLayout.css";
import Brand from "./Brand";

const groups = [
  {
    title: "MAIN",
    items: [
      { to: "/dashboard", label: "Home", icon: House, end: true },
      { to: "/dashboard/study", label: "Study Session", icon: Timer },
      { to: "/dashboard/monitoring", label: "Monitoring", icon: Camera },
      { to: "/dashboard/history", label: "History", icon: History },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      {
        to: "/dashboard/recommendations",
        label: "Recommendations",
        icon: Lightbulb,
      },
      { to: "/dashboard/analytics", label: "Analytics", icon: ChartColumn },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        to: "/dashboard/settings",
        label: "Profile & Settings",
        icon: Settings,
      },
    ],
  },
];

function DashboardLayout() {
  const navigate = useNavigate();

  const [name, setName] = useState(
  () => localStorage.getItem("idesk_user_name") || "Student"
  );

  const [showLogout, setShowLogout] = useState(false);

  const [avatar, setAvatar] = useState(
    () => localStorage.getItem("idesk_avatar") || ""
  );

  useEffect(() => {
    const updateProfile = () => {
      setName(localStorage.getItem("idesk_user_name") || "Student");
      setAvatar(localStorage.getItem("idesk_avatar") || "");
    };

    window.addEventListener("idesk-profile-updated", updateProfile);

    return () => {
      window.removeEventListener("idesk-profile-updated", updateProfile);
    };
  }, []);

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const side = Math.min(img.width, img.height);

      canvas.getContext("2d").drawImage(
        img,
        (img.width - side) / 2,
        (img.height - side) / 2,
        side,
        side,
        0,
        0,
        size,
        size
      );

      const data = canvas.toDataURL("image/jpeg", 0.85);

      setAvatar(data);
      window.dispatchEvent(new Event("idesk-profile-updated"));

      try {
        localStorage.setItem("idesk_avatar", data);
      } catch {
        // The photo remains available for this visit.
      }

      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  const handleLogout = () => {
    setShowLogout(false);

    // Keep profile, preferences and distraction history.
    // Remove only the temporary login session marker.
    localStorage.removeItem("idesk_logged_in");

    navigate("/login");
  };

  return (
    <div className="gl-app">
      <aside className="gl-side glass">
        <div className="gl-brand">
          <Brand size={36} />
        </div>

        <label className="gl-profile">
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handlePhoto}
          />

          <div className="gl-avatar">
            {avatar ? <img src={avatar} alt="Profile" /> : name[0]}
            <i className="gl-avatar-edit">
              <Camera size={11} />
            </i>
          </div>

          <div className="gl-profile-text">
            <strong>{name}</strong>
            <small>Tap photo to change</small>
          </div>
        </label>

        {groups.map((g) => (
          <div key={g.title}>
            <p className="gl-group">{g.title}</p>

            {g.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive ? "gl-link active" : "gl-link"
                  }
                >
                  <Icon size={19} strokeWidth={2} />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        ))}

        <button
          className="gl-link gl-logout"
          onClick={() => setShowLogout(true)}
        >
          <LogOut size={19} strokeWidth={2} />
          Log Out
        </button>
      </aside>

      <main className="gl-main glass">
        <Outlet context={{ avatar, name }} />
      </main>

      {showLogout && (
        <div className="logout-overlay">
          <div
            className="logout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
          >
            <button
              className="logout-close"
              onClick={() => setShowLogout(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="logout-icon">
              <LogOut size={28} />
            </div>

            <h2 id="logout-title">Log Out?</h2>

            <p>
              Are you sure you want to log out of your iDesk account?
            </p>

            <div className="logout-actions">
              <button
                className="logout-cancel"
                onClick={() => setShowLogout(false)}
              >
                Cancel
              </button>

              <button
                className="logout-confirm"
                onClick={handleLogout}
              >
                Yes, Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardLayout;
