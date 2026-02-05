import FeatureSection from "../components/FeatureSection";

export default function ReactTraining() {
  return (
    <div className="page">
      <h1>ReactJS Training in Hyderabad</h1>

      <FeatureSection
        title="What You Will Learn"
        items={[
          "React Fundamentals & Hooks",
          "Component Design Patterns",
          "State Management",
          "Performance Optimization",
          "Real-time Projects"
        ]}
      />

      <button className="cta-primary">Enroll Now</button>
    </div>
  );
}
