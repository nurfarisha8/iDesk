
import {
  Lightbulb,
  Smartphone,
  Clock,
  Target,
  BookOpen,
  CircleHelp,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { sampleEvents } from "../../data/sampleData";
import "./Recommendations.css";

export default function Recommendations() {
  const personalCount = sampleEvents.filter(
    (event) => event.label === "personal"
  ).length;

  const studyCount = sampleEvents.filter(
    (event) => event.label === "study"
  ).length;

  const unconfirmedCount = sampleEvents.filter(
    (event) => event.label === "potential"
  ).length;

  const recommendations = [
    {
      icon: Smartphone,
      category: "PHONE MANAGEMENT",
      title: "Keep Your Smartphone Out of Reach",
      description:
        "Place your smartphone away from your immediate study area to reduce unnecessary personal interactions.",
      reason: `${personalCount} personal smartphone interactions were recorded.`,
      color: "pink",
      priority: "High priority",
    },
    {
      icon: Clock,
      category: "TIME MANAGEMENT",
      title: "Try Pomodoro Mode",
      description:
        "Break your study time into 25-minute focus intervals followed by short breaks to maintain concentration.",
      reason:
        "Structured study intervals can help organise study activities.",
      color: "blue",
    },
    {
      icon: CircleHelp,
      category: "INTERACTION AWARENESS",
      title: "Review Unconfirmed Interactions",
      description:
        "Review smartphone interactions that have not yet been classified to improve awareness of usage patterns.",
      reason: `${unconfirmedCount} interactions are still unconfirmed.`,
      color: "yellow",
    },
    {
      icon: BookOpen,
      category: "STUDY HABITS",
      title: "Maintain Purposeful Smartphone Usage",
      description:
        "Continue using your smartphone for academic activities while minimising unnecessary personal usage.",
      reason: `${studyCount} study-related interactions were recorded.`,
      color: "green",
    },
  ];

  const priority = recommendations[0];

  return (
    <div className="recommend-page">

      {/* Header */}
      <div className="recommend-header">
        <span className="recommend-eyebrow">
          PERSONAL STUDY GUIDANCE
        </span>

        <h1>Adaptive Recommendations</h1>

        <p>
          Discover personalised suggestions to improve concentration
          and develop healthier smartphone usage habits.
        </p>
      </div>

      {/* Priority recommendation */}
      <section className="recommend-priority">
        <div className="recommend-priority-icon">
          <Sparkles size={25} />
        </div>

        <div className="recommend-priority-content">
          <span>YOUR PRIORITY RECOMMENDATION</span>

          <h2>{priority.title}</h2>

          <p>{priority.description}</p>

          <small>
            <Target size={14} />
            {priority.reason}
          </small>
        </div>

        <div className="recommend-priority-label">
          {priority.priority}
        </div>
      </section>

      {/* Recommendation cards */}
      <section className="recommend-section">
        <div className="recommend-section-heading">
          <div>
            <span>PERSONALISED SUGGESTIONS</span>
            <h2>Recommendations for Better Focus</h2>
            <p>
              Small improvements that can support more productive
              study sessions.
            </p>
          </div>

          <Lightbulb size={25} />
        </div>

        <div className="recommend-grid">
          {recommendations.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="recommend-card" key={item.title}>
                <div className="recommend-card-top">
                  <div className={`recommend-icon ${item.color}`}>
                    <Icon size={22} />
                  </div>

                  <span className="recommend-number">
                    0{index + 1}
                  </span>
                </div>

                <span className="recommend-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p className="recommend-description">
                  {item.description}
                </p>

                <div className="recommend-reason">
                  <CheckCircle2 size={16} />
                  <span>{item.reason}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Focus reminder */}
      <section className="recommend-reminder">
        <div className="recommend-reminder-icon">
          <Target size={23} />
        </div>

        <div>
          <h3>A Little Reminder</h3>
          <p>
            Building better study habits takes time. Start with one
            small change and practise it consistently during study sessions.
          </p>
        </div>
      </section>

      {/* Study session link */}
      <section className="recommend-action">
        <div>
          <h3>Ready for your next focused study session?</h3>
          <p>Put these recommendations into practice.</p>
        </div>

        <Link to="/dashboard/study" className="recommend-start-btn">
          Start Studying
          <ArrowRight size={17} />
        </Link>
      </section>

      <div className="recommend-footer">
        <Lightbulb size={17} />
        <span>
          Recommendations are generated using sample interaction
          data for the iDesk FYP1 prototype.
        </span>
      </div>

    </div>
  );
}
