// Importing social media icons
import {
  FaWhatsapp,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaArrowUp
} from "react-icons/fa";

// Importing Link for internal navigation (React Router)
import { Link } from "react-router-dom";

export default function Footer() {

  // Function to scroll smoothly to top of page
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer-pro">

      {/* Background layer (for gradients / effects) */}
      <div className="footer-bg"></div>

      <div className="footer-inner">

        {/* ===== BRAND SECTION ===== */}
        <div className="footer-brand">

          {/* Logo */}
          <img
            src="https://edupoly.in/assets/fullstack-training-hyderabad.png"
            alt="Edupoly"
          />

          {/* Short description */}
          <p>
            <strong>Edupoly</strong> empowers careers with
            industry-ready training, real-time projects, and expert mentorship.
          </p>
        </div>

        {/* ===== PROGRAM LINKS ===== */}
        <div className="footer-col">
          <h4>Programs</h4>

          {/* Internal navigation links */}
          <Link to="/react-training">React Training</Link>
          <Link to="/angular-training">Angular Training</Link>
          <Link to="/mern-training">MERN Stack</Link>
          <Link to="/python-training">Python Training</Link>
        </div>

        {/* ===== COMPANY LINKS ===== */}
        <div className="footer-col">
          <h4>Company</h4>

          <Link to="/">About</Link>
          <Link to="/">Contact</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>

        {/* ===== SOCIAL + ACTION ===== */}
        <div className="footer-social">
          <h4>Connect</h4>

          {/* Social media icons */}
          <div className="social-row">
            <a href="https://wa.me/91XXXXXXXXXX" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>

            <a href="https://github.com/" aria-label="GitHub">
              <FaGithub />
            </a>

            <a href="https://instagram.com/" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="https://linkedin.com/" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>

          {/* Back to top button */}
          <button className="to-top" onClick={scrollTop}>
            <FaArrowUp />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      {/* ===== FOOTER BOTTOM ===== */}
      <div className="footer-bottom">

        {/* Dynamic year (auto updates every year) */}
        © {new Date().getFullYear()} Edupoly Solutions Pvt Ltd
      </div>
    </footer>
  );
}