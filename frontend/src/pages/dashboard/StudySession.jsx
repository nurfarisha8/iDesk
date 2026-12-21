import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Camera,
  Coffee,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Timer,
} from "lucide-react";
import "./StudySession.css";

const FOCUS = 25 * 60;
const SESSION_STORAGE_KEY = "idesk_study_sessions";
const BREAK = 5 * 60;
const presets = [15, 25, 45, 60];
const R = 112;
const C = 2 * Math.PI * R;

export default function StudySession() {
  const [mode, setMode] = useState("timer"); // "timer" or "pomodoro"
  const [minutes, setMinutes] = useState(25);
  const [phase, setPhase] = useState("focus");
  const [round, setRound] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const saveCompletedSession = (completedMinutes, sessionMode) => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      const existingSessions = Array.isArray(parsed) ? parsed : [];

      const newSession = {
        id: Date.now(),
        date: new Date().toISOString(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        mode: sessionMode,
        minutes: completedMinutes,
        interactions: 0,
      };

      const updatedSessions = [newSession, ...existingSessions];

      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(updatedSessions)
      );

      window.dispatchEvent(new Event("idesk-sessions-updated"));
    } catch (error) {
      console.error("Unable to save study session:", error);
    }
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () => setSecondsLeft((s) => Math.max(0, s - 1)),
      1000,
    );
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft > 0) return;
    if (mode === "pomodoro") {
      if (phase === "focus") {
        saveCompletedSession(25, "Pomodoro");

        setPhase("break");
        setSecondsLeft(BREAK);
      } else {
        setPhase("focus");
        setRound((r) => r + 1);
        setSecondsLeft(FOCUS);
      }
    } else {
      saveCompletedSession(minutes, "Timer");
      setRunning(false);
    }
  }, [secondsLeft, mode, phase]);

  const onBreak = mode === "pomodoro" && phase === "break";
  const total = mode === "timer" ? minutes * 60 : onBreak ? BREAK : FOCUS;
  const progress = total > 0 ? secondsLeft / total : 0;
  const done = mode === "timer" && secondsLeft === 0;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const status = done
    ? "Complete"
    : running
      ? "Running"
      : secondsLeft === total
        ? "Ready"
        : "Paused";
  const label =
    mode === "timer"
      ? done
        ? "COMPLETE"
        : "FOCUS TIME"
      : onBreak
        ? "BREAK"
        : `FOCUS · ROUND ${round}`;

  const changeMode = (m) => {
    if (running) return;
    setMode(m);
    setPhase("focus");
    setRound(1);
    setSecondsLeft(m === "timer" ? minutes * 60 : FOCUS);
  };

  const pick = (value) => {
    const v = Math.min(180, Math.max(1, Number(value) || 1));
    setMinutes(v);
    if (!running) setSecondsLeft(v * 60);
  };

  const reset = () => {
    setRunning(false);
    setPhase("focus");
    setRound(1);
    setSecondsLeft(mode === "timer" ? minutes * 60 : FOCUS);
  };

  const toggle = () => {
    if (done) {
      reset();
      return;
    }
    setRunning((r) => !r);
  };

  return (
    <>
      <header className="gl-head">
        <div>
          <h1>Study Session</h1>
          <p className="gl-sub">Choose a mode and start studying.</p>
        </div>
      </header>

      <section className="ss-grid">
        <div className="ss-main glass">
          <div className="ss-tabs">
            <button
              className={mode === "timer" ? "ss-tab on" : "ss-tab"}
              onClick={() => changeMode("timer")}
              disabled={running}
            >
              <Timer size={18} /> Timer Mode
            </button>
            <button
              className={mode === "pomodoro" ? "ss-tab on" : "ss-tab"}
              onClick={() => changeMode("pomodoro")}
              disabled={running}
            >
              <Coffee size={18} /> Pomodoro Mode
            </button>
          </div>

          <div className="ss-ringwrap">
            <svg viewBox="0 0 260 260" className="ss-ring">
              <defs>
                <linearGradient id="ssFocus" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2563eb" />
                  <stop offset="1" stopColor="#14b8a6" />
                </linearGradient>
                <linearGradient id="ssBreak" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f59e0b" />
                  <stop offset="1" stopColor="#22c55e" />
                </linearGradient>
              </defs>
              <circle className="bg" cx="130" cy="130" r={R} />
              <circle
                className="fg"
                cx="130"
                cy="130"
                r={R}
                stroke={onBreak ? "url(#ssBreak)" : "url(#ssFocus)"}
                strokeDasharray={C}
                strokeDashoffset={C * (1 - progress)}
              />
            </svg>
            <div className="ss-time">
              {mm}:{ss}
              <small>{label}</small>
            </div>
          </div>

          {mode === "timer" ? (
            <div className="ss-presets">
              {presets.map((p) => (
                <button
                  key={p}
                  className={minutes === p ? "ss-chip on" : "ss-chip"}
                  onClick={() => pick(p)}
                  disabled={running}
                >
                  {p} min
                </button>
              ))}
              <label className="ss-custom">
                Custom
                <input
                  type="number"
                  min="1"
                  max="180"
                  value={minutes}
                  onChange={(e) => pick(e.target.value)}
                  disabled={running}
                />
                min
              </label>
            </div>
          ) : (
            <p className="ss-phase">
              {onBreak
                ? "Break interval · 5 minutes"
                : "Focus interval · 25 minutes"}
            </p>
          )}

          <div className="ss-actions">
            <button className="ss-btn primary" onClick={toggle}>
              {done ? (
                <RotateCcw size={18} />
              ) : running ? (
                <Pause size={18} />
              ) : (
                <Play size={18} />
              )}
              {done ? "Start again" : running ? "Pause" : "Start Studying"}
            </button>
            <button className="ss-btn ghost" onClick={reset}>
              <RotateCcw size={18} /> Reset
            </button>
          </div>
        </div>

        <div className="ss-side">
          <div className="ss-card glass">
            <h3>Session info</h3>
            <ul>
              <li>
                <span>Mode</span>
                <b>{mode === "timer" ? "Timer" : "Pomodoro"}</b>
              </li>
              <li>
                <span>Length</span>
                <b>
                  {mode === "timer"
                    ? `${minutes} min`
                    : "25 min focus / 5 min break"}
                </b>
              </li>
              <li>
                <span>Status</span>
                <b>{status}</b>
              </li>
            </ul>
          </div>

          <div className="ss-card glass">
            <div className="ss-ico">
              <Camera size={20} />
            </div>
            <h3>Webcam monitoring</h3>
            <p>
              Turn on monitoring to record phone interactions during this
              session.
            </p>
            <Link to="/dashboard/monitoring" className="pill dark">
              Open Monitoring
            </Link>
          </div>

          <div className="ss-card glass">
            <div className="ss-ico alt">
              <Lightbulb size={20} />
            </div>
            <h3>Tip</h3>
            <p>
              Place your phone about 40 to 60 cm from the webcam so iDesk can
              see it clearly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
