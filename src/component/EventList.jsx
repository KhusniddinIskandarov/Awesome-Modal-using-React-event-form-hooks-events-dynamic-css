import style from "./EventList.module.css";

function EventList({ events, handleDelete }) {
  return (
    <div>
      {events.length === 0 && (
        <p style={{ color: "#64748b", marginTop: "32px" }}>
          No events yet. Click <strong>+ Add Event</strong> to create one.
        </p>
      )}
      {events.map((event) => (
        <div className={style.card} key={event.id}>
          <h2 style={{ margin: "0 0 8px", color: "#0f172a" }}>{event.title}</h2>
          <p style={{ margin: "0 0 12px", color: "#64748b" }}>
            {event.location} · {event.date}
          </p>
          <button
            className={style["card-button"]}
            onClick={() => handleDelete(event.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default EventList;
