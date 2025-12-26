import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  // Auth state from localStorage (single source of truth)
  const role = localStorage.getItem("role"); // "passenger" | "admin"
  const isLoggedIn = !!role;

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/auth"); // redirect to login/auth page
  };

  return (
    <nav className="navbar">

      {/* LEFT: Logo + Brand */}
      <div className="navbar-brand">
        <img
          src="/images/logo1.png"
          alt="Aeronex Airways Logo"
          className="navbar-logo"
        />
        <span className="brand-text">AERONEX AIRWAYS</span>
      </div>

      {/* RIGHT: Links */}
      <div className="navbar-links">

        <NavLink to="/" className="nav-link">
          About
        </NavLink>

        <NavLink to="/search" className="nav-link">
          Search Flights
        </NavLink>

        {/* NOT logged in */}
        {!isLoggedIn && (
          <NavLink to="/auth" className="nav-link">
            Login / Sign Up
          </NavLink>
        )}

        {/* Passenger */}
        {isLoggedIn && role === "passenger" && (
          <NavLink to="/passenger/dashboard" className="nav-link">
            Passenger Dashboard
          </NavLink>
        )}

        {/* Admin */}
        {isLoggedIn && role === "admin" && (
          <NavLink to="/admin/dashboard" className="nav-link">
            Admin Dashboard
          </NavLink>
        )}

        {/* Logout */}
        {isLoggedIn && (
          <button onClick={handleLogout} className="nav-link logout-btn">
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
