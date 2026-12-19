import { useNavigate } from "react-router-dom";

function Overview() {
  const navigate = useNavigate();

  return (
    <>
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

      <section className="welcome-banner">
        <div>
          <p className="welcome-label">YOUR STUDY SPACE</p>
          <h2>Stay Focused. Study Smarter.</h2>
          <p>Every focused minute brings you closer to your goals.</p>
        </div>
        <div className="welcome-icon">📚</div>
      </section>

      <section className="stats-grid">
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

      <section className="dashboard-grid">
        <div className="content-card">
          <div className="section-heading">
            <h3>Study Timer</h3>
            <span>⏰</span>
          </div>
          <p>Manage your study time and stay productive.</p>
          <div className="timer-display">25:00</div>
          <button
            className="primary-button"
            onClick={() => navigate("/dashboard/study")}
          >
            Start Studying
          </button>
        </div>

        <div className="content-card">
          <div className="section-heading">
            <h3>Distraction Monitoring</h3>
            <span>📱</span>
          </div>
          <p>Monitor smartphone distractions during your study sessions.</p>
          <div className="monitor-status">
            <span className="status-dot"></span>
            Monitoring not started
          </div>
          <button
            className="secondary-button"
            onClick={() => navigate("/dashboard/monitoring")}
          >
            Start Monitoring
          </button>
        </div>
      </section>

      <section className="content-card activity-card">
        <h3>Recent Activity</h3>
        <p className="empty-message">
          No study activity yet. Start your first session!
        </p>
      </section>
    </>
  );
}

export default Overview;
