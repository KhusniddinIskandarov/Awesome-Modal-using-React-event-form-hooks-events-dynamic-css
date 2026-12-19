import { useState } from "react";
import "./NewEventForm.css";
import { v4 as uuidv4 } from "uuid";

function NewEventForm({ newEvent }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("Tashkent");

  const resetInputs = () => {
    setTitle("");
    setDate("");
    setLocation("Tashkent");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const event = {
      title: title.trim(),
      date,
      location,
      id: uuidv4(),
    };
    newEvent(event);
    resetInputs();
  };

  return (
    <div className="new-event-form">
      <form onSubmit={handleSubmit}>
        <label>
          <span>Event Title:</span>
          <input
            required
            type="text"
            placeholder="e.g. Frontend Meetup"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
        </label>
        <label>
          <span>Event Date:</span>
          <input
            required
            type="date"
            onChange={(e) => setDate(e.target.value)}
            value={date}
          />
        </label>
        <label>
          <span>Event Location:</span>
          <select
            onChange={(e) => setLocation(e.target.value)}
            value={location}
          >
            <option value="Tashkent">Tashkent</option>
            <option value="Khorezm">Khorezm</option>
            <option value="Samarkand">Samarkand</option>
            <option value="Remote">Remote</option>
          </select>
        </label>
        <button type="submit">Add Event</button>
        <button
          onClick={resetInputs}
          type="button"
          style={{
            backgroundColor: "#f1f5f9",
            color: "#334155",
            boxShadow: "none",
            marginTop: "8px",
          }}
        >
          Reset Inputs
        </button>
      </form>
    </div>
  );
}

export default NewEventForm;
