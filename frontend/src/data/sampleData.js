// Sample data for the FYP1 prototype.

// Focus minutes per day (Overview chart, Analytics)
export const weeklyFocus = [
  { day: "Mon", minutes: 90 },
  { day: "Tue", minutes: 120 },
  { day: "Wed", minutes: 75 },
  { day: "Thu", minutes: 150 },
  { day: "Fri", minutes: 110 },
  { day: "Sat", minutes: 105 },
  { day: "Sun", minutes: 60 },
];

// Today's summary cards (Overview)
export const todayStats = {
  studyTime: "1h 45m",
  sessions: 3,
  phoneInteractions: 5,
  focusScore: 92,
};

// This week's interactions by label (Overview donut, Analytics)
export const interactionSplit = [
  { name: "Study-related", value: 3, color: "#2563eb" },
  { name: "Personal", value: 4, color: "#14b8a6" },
  { name: "Unconfirmed", value: 2, color: "#f59e0b" },
];

// Smartphone events, newest first. Fields follow the ERD
// (event_time, event_duration, event_type) plus the user's label.
// type:  "presence" | "holding" | "visible_interaction"
// label: "study" | "personal" | "potential" (potential = not confirmed yet)
export const sampleEvents = [
  {
    id: 1,
    time: "2026-12-20T14:25:00",
    duration: 5,
    type: "presence",
    label: "potential",
  },
  {
    id: 2,
    time: "2026-12-20T14:20:00",
    duration: 21,
    type: "holding",
    label: "personal",
  },
  {
    id: 3,
    time: "2026-12-20T11:03:00",
    duration: 8,
    type: "visible_interaction",
    label: "potential",
  },
  {
    id: 4,
    time: "2026-12-20T10:15:00",
    duration: 35,
    type: "visible_interaction",
    label: "study",
  },
  {
    id: 5,
    time: "2026-12-20T09:42:00",
    duration: 14,
    type: "holding",
    label: "personal",
  },
  {
    id: 6,
    time: "2026-12-19T20:10:00",
    duration: 42,
    type: "visible_interaction",
    label: "personal",
  },
  {
    id: 7,
    time: "2026-12-18T20:15:00",
    duration: 12,
    type: "visible_interaction",
    label: "personal",
  },
  {
    id: 8,
    time: "2026-12-17T19:30:00",
    duration: 28,
    type: "holding",
    label: "study",
  },
  {
    id: 9,
    time: "2026-12-16T21:00:00",
    duration: 9,
    type: "visible_interaction",
    label: "study",
  },
];

// Today's study sessions (History, Analytics)
export const sampleSessions = [
  { id: 1, time: "09:30", mode: "Pomodoro", minutes: 50, interactions: 2 },
  { id: 2, time: "11:00", mode: "Pomodoro", minutes: 25, interactions: 1 },
  { id: 3, time: "14:00", mode: "Timer", minutes: 30, interactions: 2 },
];

// Recommendations with a reason (Recommendations page)
export const sampleRecommendations = [
  {
    id: 1,
    text: "Try Pomodoro Mode with 25-minute focus intervals.",
    reason: "2 phone interactions happened in a 50-minute session.",
  },
  {
    id: 2,
    text: "Place your phone out of reach during focus intervals.",
    reason: "Most personal interactions happen while holding the phone.",
  },
  {
    id: 3,
    text: "Take a short break every 25 minutes.",
    reason: "Interactions rise in the second half of long sessions.",
  },
];
