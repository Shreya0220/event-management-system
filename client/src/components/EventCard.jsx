function EventCard() {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-80 border">
      <h2 className="text-2xl font-bold text-blue-700">
        Tech Fest 2026
      </h2>

      <p className="text-gray-600 mt-2">
        Date: 15 July 2026
      </p>

      <p className="text-gray-600">
        Location: PSIT Kanpur
      </p>

      <button className="mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg">
        Register
      </button>
    </div>
  );
}

export default EventCard;