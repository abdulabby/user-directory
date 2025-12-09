// src/components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { setAuthToken } from "../api";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear token from axios + localStorage
    setAuthToken(null);
    // Redirect to login page
    navigate("/login");
  };

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand">
          <span className="brand-logo">UM</span>
          <div>
            <div className="brand-title">User Management</div>
            <div className="brand-subtitle">TCS Assignment</div>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink to="/list" className="nav-link">
            List
          </NavLink>

          <NavLink to="/add" className="nav-link">
            Add
          </NavLink>

          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>

          <button
            type="button"
            className="nav-link"
            onClick={handleLogout}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
