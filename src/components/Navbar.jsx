import "./Navbar.css";
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="logo">
        <img src="/navlogo.png" alt="NovaNectar Logo" />
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Links */}
      <div className={menuOpen ? "nav-menu-wrapper active" : "nav-menu-wrapper"}>
        <div className="nav-backdrop" onClick={() => setMenuOpen(false)}></div>
        <ul className={menuOpen ? "nav-links active" : "nav-links"}>

          <li>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/courses" onClick={() => setMenuOpen(false)}>
              Courses
            </NavLink>
          </li>

          <li className="dropdown">

            <span className="dropdown-title">
              Internships ▾
            </span>

            <ul className="dropdown-menu">

              <li>
                <NavLink
                  to="/internships/online"
                  onClick={() => setMenuOpen(false)}
                >
                  Online Internship
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/internships/offline"
                  onClick={() => setMenuOpen(false)}
                >
                  Offline Internship
                </NavLink>
              </li>

            </ul>

          </li>

          <li>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/placement" onClick={() => setMenuOpen(false)}>
              Placement
            </NavLink>
          </li>

          <li>
            <NavLink to="/testimonials" onClick={() => setMenuOpen(false)}>
              Testimonials
            </NavLink>
          </li>

          <li>
            <NavLink to="/faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </NavLink>
          </li>

          {/* Mobile-only Auth Links */}
          <li className="mobile-auth">
            {isAuthenticated ? (
              <div className="mobile-auth-btns">
                <Link to="/my-enrollments" className="nav-username" onClick={() => setMenuOpen(false)}>
                  Hi, {user?.name?.split(" ")[0]}
                </Link>
                <button className="login" onClick={handleLogout}>
                  Log Out
                </button>
              </div>
            ) : (
              <div className="mobile-auth-btns">
                <NavLink to="/login" onClick={() => setMenuOpen(false)}>
                  <button className="login">Log In</button>
                </NavLink>

                <NavLink to="/signup" onClick={() => setMenuOpen(false)}>
                  <button className="signup">Sign Up</button>
                </NavLink>
              </div>
            )}
          </li>

        </ul>
      </div>

      {/* Desktop Buttons */}
      <div className="nav-btns">

        {isAuthenticated ? (
          <>
            <Link to="/my-enrollments" className="nav-username">
              Hi, {user?.name?.split(" ")[0]}
            </Link>
            <button className="login" onClick={handleLogout}>
              Log Out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">
              <button className="login">Log In</button>
            </NavLink>

            <NavLink to="/signup">
              <button className="signup">Sign Up</button>
            </NavLink>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;