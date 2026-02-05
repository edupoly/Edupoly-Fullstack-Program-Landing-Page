import FeatureSection from "../components/FeatureSection";

export default function MernTraining() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>MERN Stack Training in Hyderabad</h1>
        <p>Full Stack Development with MongoDB, Express, React & NodeJS</p>
      </section>

      <FeatureSection
        title="MERN Stack Coverage"
        items={[
          "MongoDB & Database Design",
          "NodeJS & Express Backend",
          "REST APIs & Authentication",
          "React Frontend Development",
          "Full Stack Project Integration"
        ]}
      />

      <FeatureSection
        title="Industry Projects & Interviews"
        items={[
          "End-to-End Full Stack Projects",
          "CI/CD & Deployment",
          "Debugging Real-time Issues",
          "Mock Interviews & Assessments"
        ]}
      />

      <button className="cta-primary">Enroll Now</button>
    </div>
  );
}
