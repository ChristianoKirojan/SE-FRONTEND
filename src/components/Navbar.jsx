import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-yellow-500">FitnessPro</h1>
      <div className="space-x-6 font-medium">
        <Link className="hover:text-yellow-500" to="/">Home</Link>
        <Link className="hover:text-yellow-500" to="/booking">Booking</Link>
        <Link className="hover:text-yellow-500" to="/schedule">Schedule</Link>
      </div>
    </nav>
  );
}