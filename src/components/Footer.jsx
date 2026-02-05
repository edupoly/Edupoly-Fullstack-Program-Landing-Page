import {
  FaWhatsapp,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaArrowUp
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer-pro">
      {/* ambient background */}
      <div className="footer-bg"></div>

      <div className="footer-inner">

        {/* BRAND */}
        <div className="footer-brand">
          <img
            src="https://edupoly.in/assets/fullstack-training-hyderabad.png"
            alt="Edupoly"
          />
          <p>
            <strong>Edupoly</strong> empowers careers with
            industry-ready training, real-time projects, and expert mentorship.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-col">
          <h4>Programs</h4>
          <Link to="/react-training">React Training</Link>
          <Link to="/angular-training">Angular Training</Link>
          <Link to="/mern-training">MERN Stack</Link>
          <Link to="/python-training">Python Training</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/">About</Link>
          <Link to="/">Contact</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>

        {/* SOCIAL + ACTION */}
        <div className="footer-social">
          <h4>Connect</h4>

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

          <button className="to-top" onClick={scrollTop}>
            <FaArrowUp />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Edupoly Solutions Pvt Ltd
      </div>
    </footer>
  );
}
