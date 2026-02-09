import {
  FaReact,
  FaCheckCircle,
  FaProjectDiagram,
  FaCloud,
  FaTools
} from "react-icons/fa";

export default function ReactMasteryShowcase() {
  const highlights = [
    "In-depth Technical Coverage",
    "100% Practical Hands-on",
    "Resume & Interview Preparation",
    "100+ Scenarios Solved in Class",
    "10+ Capstone Real-time Projects",
    "Limited Batch Strength",
    "Debugging & Problem Solving",
    "45+ Hrs Live Practical Sessions",
    "100+ Extended Recordings",
    "Assessments & Certification"
  ];

  const takeaways = [
    "Refactored & Reusable Components",
    "Debugging, Error Handling & Bug Finding",
    "Props Drilling & Parent-Child Communication",
    "State Management & UI Re-rendering",
    "Separation of Concerns with Custom Hooks",
    "Lifecycle Stages & Performance Hooks",
    "Industry Coding Best Practices",
    "Redux Toolkit & Core Redux Projects",
    "V7 Routing with SPA Development",
    "AWS Cloud Deployment with CI/CD",
    "Docker Containerisation for React Apps",
    "Complex Forms with Async Validation"
    //"Material UI & Styled Components"
  ];

  const tools = [
    "https://edupoly.in/assets/vite%20logo.png",
    "https://edupoly.in/assets/aws%20logo.png",
    "https://edupoly.in/assets/git%20logo.png",
    "https://edupoly.in/assets/docker%20logo.png",
    "https://edupoly.in/assets/materialui%20logo.png",
    "https://edupoly.in/assets/reduxtoolkit%20logo.png",
    "https://edupoly.in/assets/formiklogo.png",
    "https://edupoly.in/assets/reactrouter%20logo.png"
  ];

  return (
    <section className="react-mastery">

      {/* HERO */}
      <div className="react-hero">
        <div className="react-hero-content">
          <span className="react-badge">AI Driven • Industry Ready</span>

          <h1>
            ReactJS Training in <span>Hyderabad</span>
          </h1>

          <p>
            Build scalable, high-performance React applications with
            industry-aligned practices and real-world projects.
          </p>

          <ul className="react-highlights">
            {highlights.map((item, i) => (
              <li key={i}>
                <FaCheckCircle /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="react-hero-image">
          <img
            src="https://edupoly.in/assets/ReactJS-training-hyderabad.png"
            alt="ReactJS Training Hyderabad"
          />
        </div>
      </div>

      {/* TAKEAWAYS */}
      <div className="react-takeaways">
        <h2>Key Takeaways from Our Training</h2>

        <div className="react-takeaway-grid">
          {takeaways.map((item, index) => (
            <div className="react-takeaway-card" key={index}>
              <FaReact />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* TOOLS */}
      <div className="react-tools">
        <div className="tools-header">
          <FaTools />
          <h3>Tools & Platforms You Master</h3>
        </div>

        <div className="tools-orbit">
          {tools.map((logo, index) => (
            <div className="tool-bubble" key={index}>
              <img src={logo} alt="Tech Tool" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
