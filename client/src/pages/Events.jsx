import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events");
      setEvents(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load events");
    }
  };

  const deleteEvent = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`);

      alert("Event Deleted Successfully");
      fetchEvents();
    } catch (err) {
      console.log(err);
      alert("Failed to delete event");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        📅 All Events
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white p-5 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-bold text-blue-700">
              {event.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {event.description}
            </p>

            <p className="mt-3">
              <strong>Date:</strong> {event.date}
            </p>

            <p>
              <strong>Time:</strong> {event.time}
            </p>

            <p>
              <strong>Location:</strong> {event.location}
            </p>

            <div className="flex gap-2 mt-4">
              <Link to={`/edit-event/${event._id}`}>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Edit
                </button>
              </Link>

              <button
                onClick={() => deleteEvent(event._id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;