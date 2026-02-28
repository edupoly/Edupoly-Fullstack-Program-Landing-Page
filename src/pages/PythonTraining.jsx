// Importing reusable FeatureSection component
import FeatureSection from "../components/FeatureSection";

// Main page component for Python Training
export default function PythonTraining() {
  return (
    <div className="page">

      {/* ===== HERO SECTION ===== */}
      <section className="page-hero">

        {/* Main heading */}
        <h1>Python Training in Hyderabad</h1>

        {/* Short description */}
        <p>
          From Basics to Advanced with Projects & Problem Solving
        </p>
      </section>

      {/* ===== COURSE HIGHLIGHTS ===== */}
      <FeatureSection
        title="Python Course Highlights"

        // Topics covered in Python training
        items={[
          "Python Basics & Advanced Concepts",
          "OOPS & Data Structures",
          "File Handling & Exception Handling",
          "Problem Solving & Logic Building",
          "Real-time Project Implementation"
        ]}
      />

      {/* ===== CAREER PREPARATION ===== */}
      <FeatureSection
        title="Career Preparation"

        // Job readiness features
        items={[
          "Interview Questions & Answers",
          "Hands-on Coding Practice",
          "Capstone Mini Projects",
          "Resume & Job Guidance"
        ]}
      />

      {/* ===== CALL TO ACTION ===== */}
      <button className="cta-primary">
        Start Learning
      </button>

    </div>
  );
}