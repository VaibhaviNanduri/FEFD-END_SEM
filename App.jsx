import React, { useCallback, useState } from "react";

// ---------------- CHILD COMPONENT ----------------

const EventCard = React.memo(({ event, onBook }) => {
  console.log("Rendering child:", event.title);

  return (
    <div
      style={{
        padding: "12px",
        border: "1px solid #ccc",
        marginTop: "10px",
        borderRadius: "6px"
      }}
    >
      <h3>{event.title}</h3>
      <button onClick={() => onBook(event.id)}>Book Event</button>
    </div>
  );
});

// ---------------- PARENT COMPONENT ----------------

const EventList = () => {
  const [count, setCount] = useState(0);

  console.log("Parent Rendered");

  const events = [
    { id: 1, title: "Tech Fest" },
    { id: 2, title: "Music Night" },
    { id: 3, title: "Hackathon" }
  ];

  // useCallback prevents unnecessary recreations
  const handleBook = useCallback((eventId) => {
    console.log("Booked event:", eventId);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Event List</h2>

      {/* Button that forces the parent to re-render */}
      <button onClick={() => setCount(count + 1)}>
        Re-render Parent ({count})
      </button>

      {/* Pass memoized handler to child */}
      {events.map((event) => (
        <EventCard key={event.id} event={event} onBook={handleBook} />
      ))}
    </div>
  );
};

export default EventList;
