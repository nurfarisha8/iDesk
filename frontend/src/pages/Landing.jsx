import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChartColumn,
  Lightbulb,
  ListChecks,
  Lock,
  Play,
  ScanEye,
  ShieldCheck,
  Smartphone,
  Timer,
  Trash2,
  VideoOff,
} from "lucide-react";
import FlowBackground from "../components/FlowBackground";
import Brand from "../components/Brand";
import "./Landing.css";

const FOCUS = 25 * 60;
const words = ["Study", "Focus", "Routine", "Progress"];

const marquee = [
  "Webcam detection",
  "Timer and Pomodoro",
  "Distraction records",
  "Adaptive recommendations",
  "Progress tracking",
  "Privacy first",
];

const features = [
  {
    icon: ScanEye,
    title: "Smartphone Interaction Detection",
    text: "Uses your webcam to detect when you hold or use your phone during a study session.",
  },
  {
    icon: Timer,
    title: "Study Session Management",
    text: "Choose Timer Mode for your own duration, or Pomodoro Mode for focus and break intervals.",
  },
  {
    icon: ListChecks,
    title: "Distraction Monitoring and Recording",
    text: "Records how often and how long phone interactions happen, so you can see your patterns.",
  },
  {
    icon: Lightbulb,
    title: "Adaptive Recommendations",
    text: "Gives personalised study tips based on your recorded patterns and your feedback.",
  },
  {
    icon: ChartColumn,
    title: "Progress Tracking",
    text: "Review your sessions, statistics and recommendation history on one dashboard.",
  },
];

const survey = [
  {
    to: 92,
    text: "say their phone often or always distracts them while studying",
  },
  {
    to: 84,
    text: "said a system that detects and records distractions would be useful",
  },
  {
    to: 82,
    text: "are concerned about webcam privacy, so iDesk never saves video",
  },
];

const steps = [
  {
    icon: Play,
    title: "Start a session",
    text: "Pick Timer or Pomodoro mode and begin studying.",
  },
  {
    icon: ScanEye,
    title: "Turn on monitoring",
    text: "Allow your webcam so iDesk can detect phone interactions.",
  },
  {
    icon: ListChecks,
    title: "Confirm interactions",
    text: "Tell iDesk if a phone use was study-related or personal.",
  },
  {
    icon: Lightbulb,
    title: "Get recommendations",
    text: "Receive personalised tips and track your progress.",
  },
];

/* Fade elements in as they scroll into view */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Number that counts up when it becomes visible */
function CountUp({ to }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / 1400, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <span ref={ref}>{val}%</span>;
}

/* Card that tilts in 3D toward the mouse */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  const leave = () => {
    ref.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };
  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </div>
  );
}

/* Live demo: ticking timer + a phone being "detected" every few seconds */
function DemoCard() {
  const [left, setLeft] = useState(FOCUS);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setLeft((s) => (s <= 1 ? FOCUS : s - 1)),
      1000,
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 24), 3200);
    return () => clearInterval(id);
  }, []);

  const detected = tick % 2 === 1;
  const count = Math.ceil(tick / 2);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const focusMin = Math.floor((FOCUS - left) / 60);
  const r = 44;
  const c = 2 * Math.PI * r;

  return (
    <div className="ld-demo dk-glass">
      <div className="ld-demo-head">
        <span>SAMPLE STUDY SESSION</span>
        <em>Pomodoro</em>
      </div>

      <div className={detected ? "ld-cam detected" : "ld-cam"}>
        <span className="ld-live">
          <i /> Live preview
        </span>
        <div className="ld-scan" />
        <Smartphone className="ld-phone" size={46} strokeWidth={1.5} />
        <div className="ld-box">
          <span>smartphone 92%</span>
        </div>
      </div>

      <div className="ld-demo-foot">
        <div className="ld-mini-ring">
          <svg viewBox="0 0 110 110">
            <circle cx="55" cy="55" r={r} className="mr-bg" />
            <circle
              cx="55"
              cy="55"
              r={r}
              className="mr-fg"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - left / FOCUS)}
              transform="rotate(-90 55 55)"
            />
          </svg>
          <b>
            {mm}:{ss}
          </b>
        </div>
        <ul>
          <li>
            <span>Phone interactions</span>
            <strong>{count}</strong>
          </li>
          <li>
            <span>Status</span>
            <strong className={detected ? "warn" : "ok"}>
              {detected ? "Detected" : "Focused"}
            </strong>
          </li>
          <li>
            <span>Focus time</span>
            <strong>{focusMin} min</strong>
          </li>
        </ul>
      </div>
      <small>Preview only</small>
    </div>
  );
}

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [wi, setWi] = useState(0);

  useReveal();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setWi((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, []);

  const onHeroMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className="landing">
      <FlowBackground />

      <header className={scrolled ? "ld-nav scrolled" : "ld-nav"}>
        <a href="#home" className="ld-brand">
          <Brand onDark size={36} />
        </a>
        <nav className="ld-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how">How It Works</a>
          <a href="#privacy">Privacy</a>
        </nav>
        <div className="ld-actions">
          <Link to="/register" className="ld-btn outline">
            Sign Up
          </Link>
          <Link to="/login" className="ld-btn solid">
            Login
          </Link>
        </div>
      </header>

      <section id="home" className="ld-hero" onMouseMove={onHeroMove}>
        <div className="ld-hero-text">
          <p className="ld-label ld-fade" style={{ "--d": "0ms" }}>
            STUDY SMARTER. STAY FOCUSED.
          </p>
          <h1 className="ld-fade" style={{ "--d": "120ms" }}>
            Understand how your phone affects your{" "}
            <span key={words[wi]} className="ld-rotator">
              {words[wi]}
            </span>
          </h1>
          <p className="ld-desc ld-fade" style={{ "--d": "240ms" }}>
            iDesk is a web-based study companion for university students. It
            uses your webcam to detect smartphone interactions during study
            sessions, records them, and gives you personalised recommendations
            to help you stay focused.
          </p>
          <div className="ld-hero-btns ld-fade" style={{ "--d": "360ms" }}>
            <Link to="/register" className="ld-btn solid big ld-pulse">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="ld-btn outline big">
              Login
            </Link>
          </div>
        </div>

        <div className="ld-visual ld-fade" style={{ "--d": "300ms" }}>
          <span className="ld-float f1">
            <Smartphone size={24} />
          </span>
          <span className="ld-float f2">
            <Lightbulb size={24} />
          </span>
          <span className="ld-float f3">
            <ChartColumn size={24} />
          </span>
          <span className="ld-float f4">
            <Timer size={24} />
          </span>
          <TiltCard>
            <DemoCard />
          </TiltCard>
        </div>
      </section>

      <div className="ld-marquee">
        <div className="ld-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              <i /> {m}
            </span>
          ))}
        </div>
      </div>

      <section id="features" className="ld-section">
        <h2 className="reveal">What iDesk Does</h2>
        <p className="ld-sub reveal">
          Five main features to help you manage smartphone distractions.
        </p>
        <div className="ld-grid five">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                className="reveal"
                key={f.title}
                style={{ "--d": `${i * 90}ms` }}
              >
                <TiltCard className="ld-card dk-glass">
                  <div className="ld-ico">
                    <Icon size={24} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </section>

      <section className="ld-section tight">
        <div className="ld-grid three">
          {survey.map((s, i) => (
            <div
              className="reveal"
              key={s.to}
              style={{ "--d": `${i * 120}ms` }}
            >
              <div className="ld-stat dk-glass">
                <div className="ld-num">
                  <CountUp to={s.to} />
                </div>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="ld-source reveal">
          Source: iDesk survey of 50 university students.
        </p>
      </section>

      <section id="how" className="ld-section">
        <h2 className="reveal">How It Works</h2>
        <div className="ld-grid four">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                className="reveal"
                key={s.title}
                style={{ "--d": `${i * 110}ms` }}
              >
                <div className="ld-card dk-glass">
                  <div className="ld-step">
                    <span className="ld-stepnum">{i + 1}</span>
                    <Icon size={22} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="privacy" className="ld-section">
        <div className="ld-privacy dk-glass reveal">
          <div className="ld-shield">
            <ShieldCheck size={64} strokeWidth={1.5} />
            <h2>Your Privacy Matters</h2>
            <p>iDesk only stores interaction data such as time and duration.</p>
          </div>
          <ul>
            <li>
              <VideoOff size={22} />{" "}
              <div>
                <b>No video saved</b>
                <span>Video is processed on your device and never stored.</span>
              </div>
            </li>
            <li>
              <Lock size={22} />{" "}
              <div>
                <b>No access to phone content</b>
                <span>iDesk never reads your messages or browsing.</span>
              </div>
            </li>
            <li>
              <Trash2 size={22} />{" "}
              <div>
                <b>Delete anytime</b>
                <span>
                  You can remove your recorded data whenever you want.
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="ld-cta reveal">
        <h2>Ready to study smarter?</h2>
        <p>Create your free account and start your first focus session.</p>
        <Link to="/register" className="ld-btn solid big ld-pulse">
          Create Your Account <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="ld-footer">
        © 2026 iDesk. A Final Year Project, International Islamic University
        Malaysia.
      </footer>
    </div>
  );
}
