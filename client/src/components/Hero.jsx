import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="text-center py-16 bg-gray-100">
      <h2 className="text-5xl font-bold text-blue-700">
        Welcome to Event Management System
      </h2>

      <p className="mt-4 text-gray-600 text-lg">
        Create, Manage and Join Events Easily
      </p>

      <div className="mt-8 space-x-4">
        <Link to="/create-event">
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
            Create Event
          </button>
        </Link>

        <Link to="/events">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            View Events
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Hero;