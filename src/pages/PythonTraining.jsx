import FeatureSection from "../components/FeatureSection";

export default function PythonTraining() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Python Training in Hyderabad</h1>
        <p>From Basics to Advanced with Projects & Problem Solving</p>
      </section>

      <FeatureSection
        title="Python Course Highlights"
        items={[
          "Python Basics & Advanced Concepts",
          "OOPS & Data Structures",
          "File Handling & Exception Handling",
          "Problem Solving & Logic Building",
          "Real-time Project Implementation"
        ]}
      />

      <FeatureSection
        title="Career Preparation"
        items={[
          "Interview Questions & Answers",
          "Hands-on Coding Practice",
          "Capstone Mini Projects",
          "Resume & Job Guidance"
        ]}
      />

      <button className="cta-primary">Start Learning</button>
    </div>
  );
}
