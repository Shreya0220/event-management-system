import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreateEvent from "./pages/CreateEvent";
import Events from "./pages/Events";
import EditEvent from "./pages/EditEvent.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/create-event" element={<CreateEvent />} />
      <Route path="/events" element={<Events />} />
      <Route path="/edit-event/:id" element={<EditEvent />} />
    </Routes>
  );
}

export default App;