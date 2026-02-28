// Importing icons from react-icons for visual representation
import {
  FaBug,
  FaCode,
  FaRobot,
  FaCloud,
  FaCertificate,
  FaUserTie
} from "react-icons/fa";

// Main component that displays all training takeaways
export default function TrainingKeyTakeaways() {
  return (
    // Main section wrapper
    <section className="training-takeaways">

      {/* ===== Header Section ===== */}
      <div className="takeaways-header">
        {/* Small tag above heading */}
        <span className="takeaways-tag">Training Outcomes</span>

        {/* Main heading */}
        <h2>Key Takeaways from our Training</h2>

        {/* Short description */}
        <p>
          Our programs are designed to build real-world skills that align
          with current industry expectations.
        </p>
      </div>

      {/* ===== Grid Section (Cards container) ===== */}
      <div className="takeaways-grid">

        {/* Each Takeaway component represents one card */}

        {/* Debugging */}
        <Takeaway
          icon={<FaBug />} // Passing icon as JSX
          title="Debugging & Error Handling"
          desc="Hands-on exposure to real-time bugs, runtime errors, and practical fixing strategies."
        />

        {/* Coding Practices */}
        <Takeaway
          icon={<FaCode />}
          title="Industry Coding Best Practices"
          desc="Clean code principles, standards, and patterns followed by top engineering teams."
        />

        {/* AI Development */}
        <Takeaway
          icon={<FaRobot />}
          title="GEN AI Based Development"
          desc="Modern development workflows powered by Generative AI tools and practices."
        />

        {/* Cloud Deployment */}
        <Takeaway
          icon={<FaCloud />}
          title="Cloud & CI/CD Deployment"
          desc="Deploy applications using cloud platforms with automated CI/CD pipelines."
        />

        {/* Certification */}
        <Takeaway
          icon={<FaCertificate />}
          title="Assessments & Certification"
          desc="Continuous assessments and certification to validate your skills professionally."
        />

        {/* Mentorship */}
        <Takeaway
          icon={<FaUserTie />}
          title="Industry Experts Mentorship"
          desc="Direct guidance from experienced professionals working in real projects."
        />

      </div>
    </section>
  );
}

// Reusable component for each takeaway card
function Takeaway({ icon, title, desc }) {
  return (
    <div className="takeaway-card">

      {/* Icon section */}
      <div className="takeaway-icon">
        {icon}
      </div>

      {/* Title of the takeaway */}
      <h3>{title}</h3>

      {/* Description */}
      <p>{desc}</p>
    </div>
  );
}