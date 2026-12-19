import { NavLink, Outlet } from "react-router-dom";
import "../pages/Dashboard.css";

const menu = [
  { to: "/dashboard", label: "🏠 Overview", end: true },
  { to: "/dashboard/study", label: "⏱️ Study Session" },
  { to: "/dashboard/monitoring", label: "📱 Distraction Monitoring" },
  { to: "/dashboard/history", label: "🗂️ Distraction History" },
  { to: "/dashboard/recommendations", label: "💡 Recommendations" },
  { to: "/dashboard/analytics", label: "📊 Progress & Analytics" },
  { to: "/dashboard/settings", label: "⚙️ Profile & Settings" },
];

function DashboardLayout() {
  return (
    <div className="dashboard">
      {/* Sidebar (same classes as Wafiqah's design) */}
      <aside className="sidebar">
        <h2 className="dashboard-logo">
          iDesk<span>.</span>
        </h2>

        <p className="menu-title">MENU</p>

        <nav>
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink to="/login" className="menu-item">
            ↪ Log Out
          </NavLink>
        </div>
      </aside>

      {/* Each page appears here */}
      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
