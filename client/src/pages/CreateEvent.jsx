import { useState } from "react";
import axios from "axios";

function CreateEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/events", {
        title,
        description,
        date,
        time,
        location,
      });

      alert(res.data.message);

      setTitle("");
      setDescription("");
      setDate("");
      setTime("");
      setLocation("");
    } catch (err) {
      alert("Error creating event");
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[500px]">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Create Event
        </h2>

        <input
          type="text"
          placeholder="Event Name"
          className="w-full border p-3 rounded-lg mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Event Description"
          className="w-full border p-3 rounded-lg mb-4"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <input
          type="date"
          className="w-full border p-3 rounded-lg mb-4"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          className="w-full border p-3 rounded-lg mb-4"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full border p-3 rounded-lg mb-4"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
        >
          Create Event
        </button>
      </div>
    </div>
  );
}

export default CreateEvent;