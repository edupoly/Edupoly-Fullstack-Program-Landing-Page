// Importing React hooks
import { useEffect, useState } from "react";

// Importing Link for client-side routing (React Router)
import { Link } from "react-router-dom";

// Theme toggle button component (light/dark mode)
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {

  // State to control mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false);

  // State to track if user has scrolled (for navbar styling)
  const [scrolled, setScrolled] = useState(false);

  // Effect to listen for scroll event
  useEffect(() => {
    // Function runs on scroll
    const onScroll = () => setScrolled(window.scrollY > 20);

    // Add event listener
    window.addEventListener("scroll", onScroll);

    // Cleanup to avoid memory leaks
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Function to close mobile menu (used when clicking links)
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">

          {/* LOGO */}
          <div className="logo">
            <Link to="/">
              <img
                src="https://edupoly.in/assets/fullstack-training-hyderabad.png"
                alt="Edupoly"
              />
            </Link>
          </div>

          {/* ===== DESKTOP NAV LINKS ===== */}
          <div className="nav-links">
            <Link to="/react-training">Courses</Link>
            <Link to="/">Programs</Link>
            <Link to="/">Roadmap</Link>
            <Link to="/">About</Link>
            <Link to="/">Contact</Link>
          </div>

          {/* ===== CTA BUTTONS + THEME TOGGLE ===== */}
          <div className="cta-group">
            <button className="cta-secondary">Download Brochure</button>
            <button className="cta-primary">Enroll Now</button>

            {/* Light/Dark mode toggle */}
            <ThemeToggle />
          </div>

          {/* ===== HAMBURGER MENU (Mobile) ===== */}
          <div
            className={`menu ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)} // toggle menu
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>
      </nav>

      {/* ===== MOBILE NAVIGATION ===== */}
      <div className={`mobile-nav ${menuOpen ? "active" : ""}`}>
        <div className="mobile-content">

          {/* Links (close menu on click) */}
          <Link to="/" onClick={closeMenu}>Courses</Link>
          <Link to="/" onClick={closeMenu}>Programs</Link>
          <Link to="/" onClick={closeMenu}>Roadmap</Link>
          <Link to="/" onClick={closeMenu}>About</Link>
          <Link to="/" onClick={closeMenu}>Contact</Link>

          {/* Mobile CTA buttons */}
          <div className="mobile-cta">
            <button className="cta-secondary">Download Brochure</button>
            <button className="cta-primary">Enroll Now</button>

            {/* Theme toggle also available in mobile */}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
}