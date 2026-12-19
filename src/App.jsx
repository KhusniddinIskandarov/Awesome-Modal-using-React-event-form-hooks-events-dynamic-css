import "./App.css";
import { useState } from "react";
import Title from "./component/Title";
import Modal from "./component/Modal";
import EventList from "./component/EventList";
import NewEventForm from "./component/NewEventForm";

function App() {
  const [events, setEvents] = useState([
    {
      title: "Frontend Code Review",
      date: "2026-12-22",
      location: "Remote",
      id: 1,
    },
    {
      title: "React Workshop & Hooks Practice",
      date: "2026-12-26",
      location: "Tashkent",
      id: 2,
    },
    {
      title: "Portfolio Deployment Check",
      date: "2026-12-30",
      location: "Khorezm",
      id: 3,
    },
  ]);
  const [showContent, setShowContent] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const handleDelete = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const newEvent = (event) => {
    setEvents((prev) => [...prev, event]);
    setShowModal(false);
  };

  return (
    <div className="App">
      <Title
        title="Event Manager"
        subtitle="Create, view, and manage your upcoming events with React Hooks & Modal."
      />

      <div style={{ display: "flex", gap: "12px", justifyContent: "center", margin: "24px 0" }}>
        <button onClick={() => setShowModal(true)}>+ Add Event</button>
        <button
          onClick={() => setShowContent((prev) => !prev)}
          style={{ backgroundColor: "#e2e8f0", color: "#0f172a", boxShadow: "none" }}
        >
          {showContent ? "Hide Events" : "Show Events"}
        </button>
      </div>

      {showContent && <EventList events={events} handleDelete={handleDelete} />}

      {showModal && (
        <Modal closeModal={closeModal} isModal={true}>
          <h2>Add New Event</h2>
          <NewEventForm newEvent={newEvent} />
        </Modal>
      )}
    </div>
  );
}

export default App;
