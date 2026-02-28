// Importing reusable FeatureSection component
import FeatureSection from "../components/FeatureSection";

// Main page component for Angular Training
export default function AngularTraining() {
  return (
    <div className="page">

      {/* ===== HERO SECTION ===== */}
      <section className="page-hero">

        {/* Main heading */}
        <h1>Angular Training in Hyderabad</h1>

        {/* Short description */}
        <p>
          Build enterprise-grade applications with real-time projects
        </p>
      </section>

      {/* ===== LEARNING SECTION ===== */}
      <FeatureSection
        title="What You Will Learn"

        // Passing list of topics as array
        items={[
          "Angular Fundamentals & Architecture",
          "Components, Modules & Services",
          "Routing & Lazy Loading",
          "Forms & Validations",
          "RxJS & Observables",
          "Real-time Project Development"
        ]}
      />

      {/* ===== PROJECTS & JOB READINESS ===== */}
      <FeatureSection
        title="Projects & Job Readiness"

        // Another set of features
        items={[
          "Industry-standard Angular Projects",
          "Debugging & Performance Optimization",
          "Interview-focused Training",
          "Resume & Profile Preparation"
        ]}
      />

      {/* ===== CALL TO ACTION ===== */}
      <button className="cta-primary">
        Register Free Demo
      </button>

    </div>
  );
}