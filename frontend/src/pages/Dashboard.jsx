
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="dashboard-logo">
          iDesk<span>.</span>
        </h2>

        <p className="menu-title">MENU</p>

        <nav>
          <a href="#overview" className="menu-item active">
            🏠 Overview
          </a>
          <a href="#timer" className="menu-item">
            ⏱️ Study Timer
          </a>
          <a href="#distraction" className="menu-item">
            📱 Distraction Records
          </a>
          <a href="#statistics" className="menu-item">
            📊 Statistics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/login" className="menu-item">
            ↪ Log Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main" id="overview">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Ready for a productive study session?</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">S</div>
            <span>Student</span>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div>
            <p className="welcome-label">YOUR STUDY SPACE</p>
            <h2>Stay Focused. Study Smarter.</h2>
            <p>Every focused minute brings you closer to your goals.</p>
          </div>
          <div className="welcome-icon">📚</div>
        </section>

        {/* Summary Cards */}
        <section className="stats-grid" id="statistics">
          <div className="stat-card">
            <span>⏱️</span>
            <p>Total Study Time</p>
            <h2>0h 00m</h2>
            <small>Today's progress</small>
          </div>

          <div className="stat-card">
            <span>🎯</span>
            <p>Focus Sessions</p>
            <h2>0</h2>
            <small>Sessions completed</small>
          </div>

          <div className="stat-card">
            <span>📱</span>
            <p>Phone Distractions</p>
            <h2>0</h2>
            <small>Distractions detected</small>
          </div>
        </section>

        {/* Main Dashboard Sections */}
        <section className="dashboard-grid">
          <div className="content-card" id="timer">
            <div className="section-heading">
              <h3>Study Timer</h3>
              <span>⏰</span>
            </div>
            <p>Manage your study time and stay productive.</p>
            <div className="timer-display">25:00</div>
            <button className="primary-button">
              Start Studying
            </button>
          </div>

          <div className="content-card" id="distraction">
            <div className="section-heading">
              <h3>Distraction Monitoring</h3>
              <span>📱</span>
            </div>
            <p>Monitor smartphone distractions during your study sessions.</p>
            <div className="monitor-status">
              <span className="status-dot"></span>
              Monitoring not started
            </div>
            <button className="secondary-button">
              Start Monitoring
            </button>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="content-card activity-card">
          <h3>Recent Activity</h3>
          <p className="empty-message">
            No study activity yet. Start your first session!
          </p>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
