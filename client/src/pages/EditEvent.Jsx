import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
  });

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events");

      const selectedEvent = res.data.find((e) => e._id === id);

      if (selectedEvent) {
        setEvent(selectedEvent);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:5000/api/events/${id}`, event);

      alert("Event Updated Successfully");
      navigate("/events");
    } catch (err) {
      console.log(err);
      alert("Failed to update event");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[500px]"
      >
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Edit Event
        </h2>

        <input
          type="text"
          name="title"
          value={event.title}
          onChange={handleChange}
          placeholder="Event Name"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <textarea
          name="description"
          value={event.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="date"
          name="date"
          value={event.date?.substring(0, 10)}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="time"
          name="time"
          value={event.time}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="text"
          name="location"
          value={event.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Update Event
        </button>
      </form>
    </div>
  );
}

export default EditEvent;