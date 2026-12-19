import { useEffect, useRef, useState } from "react";

export default function Monitoring() {
  const [consented, setConsented] = useState(false);
  const [active, setActive] = useState(false);
  const [error, setError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false);
  };

  const startCamera = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setActive(true);
    } catch (err) {
      if (err.name === "NotAllowedError")
        setError(
          "Camera permission was denied. Allow it in your browser settings.",
        );
      else if (err.name === "NotFoundError")
        setError("No camera was found on this device.");
      else setError("Could not start the camera.");
    }
  };

  // Attach the camera stream once the video element exists
  useEffect(() => {
    if (active && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [active]);

  // Turn the camera off when leaving the page
  useEffect(() => stopCamera, []);

  const card = {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    margin: 24,
    maxWidth: 640,
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  };

  if (!consented) {
    return (
      <div style={card}>
        <h1>Webcam Permission and Privacy</h1>
        <p>
          iDesk uses your webcam to detect smartphone interactions during study
          sessions. Video is not saved. Only interaction data is stored.
        </p>
        <button onClick={() => setConsented(true)}>I Agree</button>
      </div>
    );
  }

  return (
    <div style={card}>
      <h1>Distraction Monitoring</h1>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {active ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{ width: "100%", borderRadius: 12, background: "#000" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: 300,
            borderRadius: 12,
            background: "#0a1f44",
            color: "#cbd5e1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Camera is off
        </div>
      )}

      <p>Status: {active ? "Camera on" : "Monitoring not started"}</p>
      {active ? (
        <button onClick={stopCamera}>Stop Monitoring</button>
      ) : (
        <button onClick={startCamera}>Start Monitoring</button>
      )}
    </div>
  );
}
