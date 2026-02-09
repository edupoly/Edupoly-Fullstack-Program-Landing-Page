import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* NAVBAR */}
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

          {/* DESKTOP LINKS */}
          <div className="nav-links">
            <Link to="/react-training">Courses</Link>
            <Link to="/">Programs</Link>
            <Link to="/">Roadmap</Link>
            <Link to="/">About</Link>
            <Link to="/">Contact</Link>
          </div>

          {/* CTA */}
          <div className="cta-group">
            <button className="cta-secondary">Download Brochure</button>
            <button className="cta-primary">Enroll Now</button>
            <ThemeToggle />
          </div>

          {/* HAMBURGER */}
          <div
            className={`menu ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-nav ${menuOpen ? "active" : ""}`}>
        <div className="mobile-content">
          <Link to="/" onClick={closeMenu}>Courses</Link>
          <Link to="/" onClick={closeMenu}>Programs</Link>
          <Link to="/" onClick={closeMenu}>Roadmap</Link>
          <Link to="/" onClick={closeMenu}>About</Link>
          <Link to="/" onClick={closeMenu}>Contact</Link>

          <div className="mobile-cta">
            <button className="cta-secondary">Download Brochure</button>
            <button className="cta-primary">Enroll Now</button>
            <ThemeToggle></ThemeToggle>
          </div>
        </div>
      </div>
    </>
  );
}
