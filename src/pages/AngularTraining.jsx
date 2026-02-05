import FeatureSection from "../components/FeatureSection";

export default function AngularTraining() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Angular Training in Hyderabad</h1>
        <p>Build enterprise-grade applications with real-time projects</p>
      </section>

      <FeatureSection
        title="What You Will Learn"
        items={[
          "Angular Fundamentals & Architecture",
          "Components, Modules & Services",
          "Routing & Lazy Loading",
          "Forms & Validations",
          "RxJS & Observables",
          "Real-time Project Development"
        ]}
      />

      <FeatureSection
        title="Projects & Job Readiness"
        items={[
          "Industry-standard Angular Projects",
          "Debugging & Performance Optimization",
          "Interview-focused Training",
          "Resume & Profile Preparation"
        ]}
      />

      <button className="cta-primary">Register Free Demo</button>
    </div>
  );
}
