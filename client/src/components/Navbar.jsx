import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">🎉 Event Management</h1>

      <ul className="flex gap-6">
        <li>
          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>
        </li>

        <li>
          <Link to="/events" className="hover:text-yellow-300">
            Events
          </Link>
        </li>

        <li>
          <Link to="/create-event" className="hover:text-yellow-300">
            Create Event
          </Link>
        </li>

        <li>
          <Link to="/login" className="hover:text-yellow-300">
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;