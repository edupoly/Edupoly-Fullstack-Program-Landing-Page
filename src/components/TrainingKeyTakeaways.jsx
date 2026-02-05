import {
  FaBug,
  FaCode,
  FaRobot,
  FaCloud,
  FaCertificate,
  FaUserTie
} from "react-icons/fa";

export default function TrainingKeyTakeaways() {
  return (
    <section className="training-takeaways">

      {/* HEADER */}
      <div className="takeaways-header">
        <span className="takeaways-tag">Training Outcomes</span>
        <h2>Key Takeaways from our Training</h2>
        <p>
          Our programs are designed to build real-world skills that align
          with current industry expectations.
        </p>
      </div>

      {/* GRID */}
      <div className="takeaways-grid">

        <Takeaway
          icon={<FaBug />}
          title="Debugging & Error Handling"
          desc="Hands-on exposure to real-time bugs, runtime errors, and practical fixing strategies."
        />

        <Takeaway
          icon={<FaCode />}
          title="Industry Coding Best Practices"
          desc="Clean code principles, standards, and patterns followed by top engineering teams."
        />

        <Takeaway
          icon={<FaRobot />}
          title="GEN AI Based Development"
          desc="Modern development workflows powered by Generative AI tools and practices."
        />

        <Takeaway
          icon={<FaCloud />}
          title="Cloud & CI/CD Deployment"
          desc="Deploy applications using cloud platforms with automated CI/CD pipelines."
        />

        <Takeaway
          icon={<FaCertificate />}
          title="Assessments & Certification"
          desc="Continuous assessments and certification to validate your skills professionally."
        />

        <Takeaway
          icon={<FaUserTie />}
          title="Industry Experts Mentorship"
          desc="Direct guidance from experienced professionals working in real projects."
        />

      </div>
    </section>
  );
}

function Takeaway({ icon, title, desc }) {
  return (
    <div className="takeaway-card">
      <div className="takeaway-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
