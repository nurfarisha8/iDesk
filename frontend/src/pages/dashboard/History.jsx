
import { useMemo, useState } from "react";

import {
  Search,
  CalendarDays,
  Smartphone,
  BookOpen,
  Clock,
  AlertCircle,
  Trash2,
  History as HistoryIcon,
  Filter,
  X,
} from "lucide-react";

import { sampleEvents } from "../../data/sampleData";
import "./History.css";

const typeNames = {
  presence: "Smartphone presence",
  holding: "Smartphone holding",
  visible_interaction: "Visible interaction",
};

const labelNames = {
  study: "Study-related",
  personal: "Personal",
  potential: "Unconfirmed",
};

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function History() {
  // Use the master dummy data
  const [events, setEvents] = useState(sampleEvents);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");
  const [showDeleteAll, setShowDeleteAll] = useState(false);

  // Interaction summary
  const total = events.length;

  const studyCount = events.filter(
    (event) => event.label === "study"
  ).length;

  const personalCount = events.filter(
    (event) => event.label === "personal"
  ).length;

  const unconfirmedCount = events.filter(
    (event) => event.label === "potential"
  ).length;

  // Search and filter records
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const type = typeNames[event.type] || event.type;
      const label = labelNames[event.label] || event.label;

      const matchesSearch =
        type.toLowerCase().includes(search.toLowerCase()) ||
        label.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || event.label === category;

      const matchesDate =
        !selectedDate ||
        new Date(event.time).toLocaleDateString("en-CA") ===
          selectedDate;

      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [events, search, category, selectedDate]);

  // Delete one record from the current prototype view
  const deleteEvent = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this interaction record?"
    );

    if (!confirmed) return;

    setEvents((previous) =>
      previous.filter((event) => event.id !== id)
    );
  };

  // Delete all records from the current prototype view
  const deleteAllEvents = () => {
    setEvents([]);
    setShowDeleteAll(false);
  };

  return (
    <div className="history-page">

      <header className="gl-head">
        <div>
          <h1>Distraction History</h1>
          <p className="gl-sub">
            Review and manage your recorded smartphone interactions.
          </p>
        </div>
      </header>

      <section className="history-stats">

        <div className="history-stat">
          <div className="history-stat-icon blue">
            <HistoryIcon size={21} />
          </div>
          <div>
            <p>Total Interactions</p>
            <h2>{total}</h2>
            <small>Recorded events</small>
          </div>
        </div>

        <div className="history-stat">
          <div className="history-stat-icon green">
            <BookOpen size={21} />
          </div>
          <div>
            <p>Study-related</p>
            <h2>{studyCount}</h2>
            <small>Academic activities</small>
          </div>
        </div>

        <div className="history-stat">
          <div className="history-stat-icon orange">
            <Smartphone size={21} />
          </div>
          <div>
            <p>Personal</p>
            <h2>{personalCount}</h2>
            <small>Personal activities</small>
          </div>
        </div>

        <div className="history-stat">
          <div className="history-stat-icon yellow">
            <AlertCircle size={21} />
          </div>
          <div>
            <p>Unconfirmed</p>
            <h2>{unconfirmedCount}</h2>
            <small>Awaiting confirmation</small>
          </div>
        </div>

      </section>

      <section className="history-card">

        <div className="history-card-heading">
          <div>
            <h2>Interaction Records</h2>
            <p>View your previously recorded activities.</p>
          </div>

          <button
            className="history-delete-all"
            onClick={() => setShowDeleteAll(true)}
            disabled={events.length === 0}
          >
            <Trash2 size={16} />
            Delete All
          </button>
        </div>

        <div className="history-filters">

          <div className="history-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search interactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button onClick={() => setSearch("")}>
                <X size={16} />
              </button>
            )}
          </div>

          <div className="history-filter">
            <Filter size={17} />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="study">Study-related</option>
              <option value="personal">Personal</option>
              <option value="potential">Unconfirmed</option>
            </select>
          </div>

          <div className="history-date">
            <CalendarDays size={17} />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

        </div>

        <div className="history-result">
          Showing {filteredEvents.length} of {total} records
        </div>

        <div className="history-table-wrapper">
          <table className="history-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Interaction Type</th>
                <th>Duration</th>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td>{formatDate(event.time)}</td>

                  <td>
                    <span className="history-time">
                      <Clock size={14} />
                      {formatTime(event.time)}
                    </span>
                  </td>

                  <td>
                    <div className="history-event">
                      <span className="history-phone-icon">
                        <Smartphone size={17} />
                      </span>
                      {typeNames[event.type] || event.type}
                    </div>
                  </td>

                  <td>{event.duration} sec</td>

                  <td>
                    <span className={`history-badge ${event.label}`}>
                      {labelNames[event.label] || event.label}
                    </span>
                  </td>

                  <td>
                    <button
                      className="history-delete"
                      title="Delete record"
                      onClick={() => deleteEvent(event.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

          {filteredEvents.length === 0 && (
            <div className="history-empty">
              <HistoryIcon size={38} />
              <h3>No records found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          )}

        </div>

      </section>

      {showDeleteAll && (
        <div className="history-modal-overlay">
          <div className="history-modal">

            <div className="history-modal-icon">
              <Trash2 size={25} />
            </div>

            <h3>Delete all history?</h3>

            <p>
              This will clear all displayed interaction records
              from the current prototype view. The original
              sample data will return when the page is reloaded.
            </p>

            <div className="history-modal-actions">
              <button
                className="history-cancel"
                onClick={() => setShowDeleteAll(false)}
              >
                Cancel
              </button>

              <button
                className="history-confirm"
                onClick={deleteAllEvents}
              >
                Delete All
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default History;
