
import {
  Clock,
  Target,
  Smartphone,
  TrendingUp,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  todayStats,
  weeklyFocus,
  sampleSessions,
} from "../../data/sampleData";

import "./Dashboard.css";

export default function Dashboard() {
  const userName =
    localStorage.getItem("idesk_user_name") || "Student";

  const totalSessionMinutes = sampleSessions.reduce(
    (total, session) => total + session.minutes,
    0
  );

  const totalInteractions = sampleSessions.reduce(
    (total, session) => total + session.interactions,
    0
  );

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">
            STUDY OVERVIEW
          </span>
          <h1>Welcome back, {userName}!</h1>
          <p>
            Track study progress and stay focused during
            your study sessions.
          </p>
        </div>
      </header>

      <section className="dashboard-stats">

        <div className="dashboard-stat">
          <Clock />
          <span>Today's Study Time</span>
          <strong>{Math.floor(totalSessionMinutes / 60)}h {totalSessionMinutes % 60}m</strong>
          <small>Completed focus duration today</small>
        </div>

        <div className="dashboard-stat">
          <Target />
          <span>Study Sessions</span>
          <strong>{sampleSessions.length}</strong>
          <small>Completed sessions today</small>
        </div>

        <div className="dashboard-stat">
          <Smartphone />
          <span>Phone Interactions</span>
          <strong>{totalInteractions}</strong>
          <small>Recorded interactions today</small>
        </div>

        <div className="dashboard-stat">
          <TrendingUp />
          <span>Focus Score</span>
          <strong>{todayStats.focusScore}%</strong>
          <small>Sample focus score</small>
        </div>

      </section>

      <section className="dashboard-chart-panel">
        <div className="dashboard-section-heading">
          <div>
            <h2>Weekly Study Progress</h2>
            <p>Daily focus duration in minutes</p>
          </div>
        </div>

        <div className="dashboard-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyFocus}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="minutes"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="dashboard-recent-panel">
        <div className="dashboard-section-heading">
          <div>
            <h2>Recent Study Sessions</h2>
            <p>Your completed study session records</p>
          </div>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Study Mode</th>
                <th>Duration</th>
                <th>Interactions</th>
              </tr>
            </thead>

            <tbody>
              {sampleSessions.map((session) => (
                <tr key={session.id}>
                  <td>{session.time}</td>
                  <td>{session.mode}</td>
                  <td>{session.minutes} minutes</td>
                  <td>{session.interactions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
