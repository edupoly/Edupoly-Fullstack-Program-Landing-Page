// Importing reusable FeatureSection component
import FeatureSection from "../components/FeatureSection";

// Main page component for MERN Training
export default function MernTraining() {
  return (
    <div className="page">

      {/* ===== HERO SECTION ===== */}
      <section className="page-hero">

        {/* Main heading */}
        <h1>MERN Stack Training in Hyderabad</h1>

        {/* Short description */}
        <p>
          Full Stack Development with MongoDB, Express, React & NodeJS
        </p>
      </section>

      {/* ===== COURSE COVERAGE ===== */}
      <FeatureSection
        title="MERN Stack Coverage"

        // Topics included in MERN training
        items={[
          "MongoDB & Database Design",
          "NodeJS & Express Backend",
          "REST APIs & Authentication",
          "React Frontend Development",
          "Full Stack Project Integration"
        ]}
      />

      {/* ===== PROJECTS & INTERVIEW PREP ===== */}
      <FeatureSection
        title="Industry Projects & Interviews"

        // Job readiness features
        items={[
          "End-to-End Full Stack Projects",
          "CI/CD & Deployment",
          "Debugging Real-time Issues",
          "Mock Interviews & Assessments"
        ]}
      />

      {/* ===== CALL TO ACTION ===== */}
      <button className="cta-primary">
        Enroll Now
      </button>

    </div>
  );
}