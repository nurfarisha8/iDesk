import { Link, useOutletContext } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CalendarDays,
  Clock,
  Flame,
  Play,
  Smartphone,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

// Sample data for the prototype
const week = [
  { day: "Mon", minutes: 90 },
  { day: "Tue", minutes: 120 },
  { day: "Wed", minutes: 75 },
  { day: "Thu", minutes: 150 },
  { day: "Fri", minutes: 110 },
  { day: "Sat", minutes: 105 },
  { day: "Sun", minutes: 60 },
];

const split = [
  { name: "Study-related", value: 3, color: "#2563eb" },
  { name: "Personal", value: 4, color: "#14b8a6" },
  { name: "Unconfirmed", value: 2, color: "#f59e0b" },
];

const stats = [
  {
    icon: Clock,
    label: "Total Study Time",
    value: "1h 45m",
    note: "Today's progress",
    trend: "+12%",
  },
  {
    icon: Target,
    label: "Focus Sessions",
    value: "3",
    note: "Sessions completed",
    trend: "+1",
  },
  {
    icon: Smartphone,
    label: "Phone Interactions",
    value: "5",
    note: "Detected today",
    trend: "-18%",
    down: true,
  },
  {
    icon: Flame,
    label: "Focus Score",
    value: "92%",
    note: "Based on your sessions",
    trend: "+4%",
  },
];

function Ring({ value }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 180 180" className="ring">
      <circle cx="90" cy="90" r={r} className="ring-bg" />
      <circle
        cx="90"
        cy="90"
        r={r}
        className="ring-fg"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value / 100)}
        transform="rotate(-90 90 90)"
      />
      <text x="90" y="92" textAnchor="middle" className="ring-num">
        {value}%
      </text>
      <text x="90" y="112" textAnchor="middle" className="ring-sub">
        daily goal
      </text>
    </svg>
  );
}

export default function Overview() {
  const { avatar, name } = useOutletContext();

  const today = new Date();
  const hour = today.getHours();
  const greet =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const dateText = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const todayIndex = (today.getDay() + 6) % 7; // Monday = 0
  const weekDays = ["M", "T", "W", "T", "F", "S", "S"].map((letter, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - todayIndex + i);
    return { letter, num: d.getDate(), isToday: i === todayIndex };
  });

  return (
    <>
      <header className="gl-head">
        <div>
          <h1>
            {greet}, {name}
          </h1>
          <p className="gl-sub">
            {dateText} · Ready for a productive study session?
          </p>
        </div>
        <div className="gl-head-actions">
          <Link to="/dashboard/history" className="pill">
            Activity log
          </Link>
          <Link to="/dashboard/study" className="pill dark">
            <Play size={14} /> Start session
          </Link>
          <div className="gl-avatar sm">
            {avatar ? <img src={avatar} alt="Profile" /> : name[0]}
          </div>
        </div>
      </header>

      <section className="gl-top">
        <div className="gl-hero tilt">
          <div>
            <span className="chip">
              <Sparkles size={14} /> Pomodoro · Focus interval
            </span>
            <h2>
              Your focus is on a <em>roll</em> today
            </h2>
            <p>
              68% of your daily goal is done, and your phone interactions are
              down compared with yesterday.
            </p>
            <div className="gl-mini">
              <div>
                <strong>3</strong>
                <small>sessions</small>
              </div>
              <div>
                <strong>1h 45m</strong>
                <small>focus time</small>
              </div>
              <div>
                <strong>92%</strong>
                <small>focus score</small>
              </div>
            </div>
            <div className="gl-hero-btns">
              <Link to="/dashboard/study" className="pill light">
                <Play size={14} /> Start studying
              </Link>
              <Link to="/dashboard/analytics" className="pill ghost">
                View progress
              </Link>
            </div>
          </div>
          <Ring value={68} />
        </div>

        <div className="gl-plan glass tilt">
          <div className="gl-date">
            <span className="gl-date-num">{today.getDate()}</span>
            <div>
              <strong>
                {today.toLocaleDateString("en-GB", { weekday: "long" })}
              </strong>
              <small>
                {today.toLocaleDateString("en-GB", {
                  month: "long",
                  year: "numeric",
                })}
              </small>
            </div>
            <CalendarDays
              size={22}
              style={{ marginLeft: "auto", color: "var(--a1)" }}
            />
          </div>

          <div className="gl-week">
            {weekDays.map((d, i) => (
              <div key={i} className={d.isToday ? "gl-day today" : "gl-day"}>
                {d.letter}
                <b>{d.num}</b>
              </div>
            ))}
          </div>

          <div className="gl-item">
            <strong>Pomodoro session</strong>
            <small>9:30 AM · 4 × 25 min</small>
          </div>
          <div className="gl-item">
            <strong>Review lecture notes</strong>
            <small>2:00 PM · Timer 45 min</small>
          </div>
        </div>
      </section>

      <section className="gl-stats">
        {stats.map((s) => {
          const Icon = s.icon;
          const Trend = s.down ? TrendingDown : TrendingUp;
          return (
            <div className="gl-stat glass tilt" key={s.label}>
              <div className="gl-stat-top">
                <div className="gl-ico">
                  <Icon size={20} />
                </div>
                <span className="trend">
                  <Trend size={13} /> {s.trend}
                </span>
              </div>
              <p className="gl-value">{s.value}</p>
              <p className="gl-label">{s.label}</p>
              <small>{s.note}</small>
            </div>
          );
        })}
      </section>

      <section className="gl-charts">
        <div className="gl-chart glass">
          <h3>Focus time this week</h3>
          <small>Minutes studied per day</small>
          <div className="gl-chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={week}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="focusFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(10,31,68,0.1)"
                  vertical={false}
                />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  fill="url(#focusFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="gl-chart glass">
          <h3>Phone interactions</h3>
          <small>Confirmed vs unconfirmed</small>
          <div style={{ height: 170, marginTop: 8 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={split}
                  dataKey="value"
                  innerRadius={48}
                  outerRadius={76}
                  paddingAngle={4}
                >
                  {split.map((s) => (
                    <Cell key={s.name} fill={s.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="gl-legend">
            {split.map((s) => (
              <li key={s.name}>
                <span className="gl-dot" style={{ background: s.color }} />
                {s.name}: <b>{s.value}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="gl-note">Sample data for the prototype.</p>
    </>
  );
}
