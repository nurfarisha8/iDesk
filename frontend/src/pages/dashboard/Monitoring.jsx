
import { useEffect, useRef, useState } from "react";

import {
  BookOpen,
  Camera,
  CameraOff,
  ListChecks,
  Lock,
  ScanEye,
  ShieldCheck,
  Smartphone,
  VideoOff,
} from "lucide-react";

import { sampleEvents } from "../../data/sampleData";
import "./Monitoring.css";

const typeName = {
  presence: "Smartphone presence",
  holding: "Smartphone holding",
  visible_interaction: "Visible interaction",
};

const labelName = {
  study: "Study-related",
  personal: "Personal",
  potential: "Unconfirmed",
};

export default function Monitoring() {
  const [consented, setConsented] = useState(
    localStorage.getItem("idesk_camera_consent") === "true"
  );

  const [active, setActive] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // Use the same master dummy data as History
  const [events, setEvents] = useState(sampleEvents);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());

    streamRef.current = null;
    setActive(false);
    setShowSample(false);
    setPending(false);
  };

  const startCamera = async () => {
    setError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      streamRef.current = stream;
      setActive(true);
    } catch (err) {
      if (err.name === "NotAllowedError") {
        setError(
          "Camera permission was denied. Allow it in your browser settings."
        );
      } else if (err.name === "NotFoundError") {
        setError("No camera was found on this device.");
      } else {
        setError("Could not start the camera.");
      }
    }
  };

  // Attach webcam stream
  useEffect(() => {
    if (active && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [active]);

  // Stop webcam when leaving the page
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  // Show or hide simulated detection
  const toggleSample = () => {
    if (showSample) {
      setShowSample(false);
      setPending(false);
    } else {
      setShowSample(true);
      setPending(true);
    }
  };

  // Temporarily classify a sample interaction
  const answer = (label) => {
    const newEvent = {
      id: Date.now(),
      time: new Date().toISOString(),
      duration: 12,
      type: "visible_interaction",
      label,
    };

    setEvents((previous) => [newEvent, ...previous]);
    setPending(false);
    setShowSample(false);
  };

  if (!consented) {
    return (
      <>
        <header className="gl-head">
          <div>
            <h1>Webcam Permission and Privacy</h1>
            <p className="gl-sub">
              Please read this before starting.
            </p>
          </div>
        </header>

        <section className="mo-card mo-consent glass">
          <div className="mo-ico big">
            <ShieldCheck size={26} />
          </div>

          <p>
            iDesk uses your webcam to detect smartphone interactions
            during study sessions.
          </p>

          <ul className="mo-points">
            <li>
              <VideoOff size={18} />
              Video is processed on your device and is not saved.
            </li>
            <li>
              <Lock size={18} />
              iDesk never reads the content of your phone.
            </li>
            <li>
              <ListChecks size={18} />
              Only interaction data (time, duration, type) is stored
              in the full implementation.
            </li>
          </ul>

          <button
            className="mo-btn primary"
            onClick={() => {
              localStorage.setItem("idesk_camera_consent", "true");
              setConsented(true);
            }}
          >
            <Camera size={18} />
            I Agree
          </button>
        </section>
      </>
    );
  }

  return (
    <>
      <header className="gl-head">
        <div>
          <h1>Distraction Monitoring</h1>
          <p className="gl-sub">
            Smartphone interaction detection during your study session.
          </p>
        </div>
      </header>

      {error && <p className="mo-error">{error}</p>}

      <section className="mo-grid">
        <div className="mo-left">

          <div className="mo-card glass">
            <div className="mo-head">
              <div className="mo-ico">
                <Camera size={20} />
              </div>
              <h3>Live Camera</h3>
            </div>

            <div className="mo-cam">
              {active ? (
                <>
                  <span className="mo-live">
                    <i /> Live
                  </span>

                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                  />

                  {showSample && (
                    <div className="mo-box">
                      <span>cell phone 83%</span>
                    </div>
                  )}
                </>
              ) : (
                <div className="mo-off">
                  <CameraOff size={42} strokeWidth={1.5} />
                  <span>Camera is off</span>
                </div>
              )}
            </div>

            <div className="mo-actions">
              {active ? (
                <button
                  className="mo-btn primary"
                  onClick={stopCamera}
                >
                  <CameraOff size={18} />
                  Stop
                </button>
              ) : (
                <button
                  className="mo-btn primary"
                  onClick={startCamera}
                >
                  <Camera size={18} />
                  Start
                </button>
              )}

              <button
                className="mo-btn ghost"
                onClick={toggleSample}
                disabled={!active}
              >
                <ScanEye size={18} />
                {showSample
                  ? "Hide sample detection"
                  : "Show sample detection"}
              </button>
            </div>
          </div>

          {pending && (
            <div className="mo-prompt glass">
              <div className="mo-ico">
                <Smartphone size={20} />
              </div>

              <div className="mo-prompt-text">
                <h3>Smartphone interaction detected</h3>
                <p>
                  Was this phone use study-related or personal?
                </p>
              </div>

              <div className="mo-prompt-btns">
                <button
                  className="mo-btn study"
                  onClick={() => answer("study")}
                >
                  <BookOpen size={16} />
                  Study-related
                </button>

                <button
                  className="mo-btn personal"
                  onClick={() => answer("personal")}
                >
                  <Smartphone size={16} />
                  Personal
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mo-right">

          <div className="mo-card glass">
            <div className="mo-head">
              <div className="mo-ico">
                <Smartphone size={20} />
              </div>
              <h3>Detection Status</h3>
            </div>

            <div className="mo-state">
              <span>Camera</span>
              <b>
                <i className={active ? "dot on" : "dot"} />
                {active ? "On" : "Off"}
              </b>
            </div>

            <div className="mo-state">
              <span>Smartphone presence</span>
              <b>
                <i className={showSample ? "dot alert" : "dot"} />
                {showSample ? "Detected" : "Not detected"}
              </b>
            </div>

            <div className="mo-state">
              <span>Smartphone holding</span>
              <b>
                <i className={showSample ? "dot alert" : "dot"} />
                {showSample ? "Detected" : "Not detected"}
              </b>
            </div>

            <div className="mo-state">
              <span>Visible interaction</span>
              <b>
                <i className={showSample ? "dot alert" : "dot"} />
                {showSample ? "Detected" : "Not detected"}
              </b>
            </div>

            <p className="mo-note">
              {showSample
                ? "Object: CELL PHONE  Confidence: 83.35%"
                : "No smartphone detected"}
              <br />
              Sample values only. Real detection will be added in
              the development stage.
            </p>
          </div>

          <div className="mo-card glass">
            <div className="mo-head">
              <div className="mo-ico">
                <ListChecks size={20} />
              </div>
              <h3>Recorded Interactions</h3>
            </div>

            <ul className="mo-list">
              {events.slice(0, 5).map((event) => (
                <li key={event.id}>
                  <span className="mo-time">
                    {new Date(event.time).toLocaleTimeString(
                      "en-GB",
                      {
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </span>

                  <div>
                    <b>{typeName[event.type]}</b>
                    <small>{event.duration} seconds</small>
                  </div>

                  <span className={`tag ${event.label}`}>
                    {labelName[event.label]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
    </>
  );
}
