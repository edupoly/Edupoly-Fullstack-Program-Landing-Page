// Importing required icons for UI visuals
import {
  FaReact,
  FaCheckCircle,
  FaProjectDiagram,
  FaCloud,
  FaTools
} from "react-icons/fa";

// Main component for React training showcase page
export default function ReactMasteryShowcase() {

  // Highlights shown in hero section (bullet points)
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

  // Key takeaways (skills users will gain)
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
    // "Material UI & Styled Components" (kept for future use)
  ];

  // Tools logos (displayed visually in orbit/grid)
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

      {/* ===== HERO SECTION ===== */}
      <div className="react-hero">

        {/* Left content */}
        <div className="react-hero-content">

          {/* Small badge */}
          <span className="react-badge">
            AI Driven • Industry Ready
          </span>

          {/* Main heading */}
          <h1>
            ReactJS Training in <span>Hyderabad</span>
          </h1>

          {/* Description */}
          <p>
            Build scalable, high-performance React applications with
            industry-aligned practices and real-world projects.
          </p>

          {/* Highlights list */}
          <ul className="react-highlights">
            {highlights.map((item, i) => (
              <li key={i}>
                {/* Check icon + text */}
                <FaCheckCircle /> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right side image */}
        <div className="react-hero-image">
          <img
            src="https://edupoly.in/assets/ReactJS-training-hyderabad.png"
            alt="ReactJS Training Hyderabad"
          />
        </div>
      </div>

      {/* ===== TAKEAWAYS SECTION ===== */}
      <div className="react-takeaways">

        {/* Section title */}
        <h2>Key Takeaways from Our Training</h2>

        {/* Grid of takeaway cards */}
        <div className="react-takeaway-grid">
          {takeaways.map((item, index) => (
            <div className="react-takeaway-card" key={index}>

              {/* React icon */}
              <FaReact />

              {/* Takeaway text */}
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ===== TOOLS SECTION ===== */}
      <div className="react-tools">

        {/* Header with icon */}
        <div className="tools-header">
          <FaTools />
          <h3>Tools & Platforms You Master</h3>
        </div>

        {/* Logos display (orbit/grid style UI) */}
        <div className="tools-orbit">
          {tools.map((logo, index) => (
            <div className="tool-bubble" key={index}>

              {/* Tool logo */}
              <img src={logo} alt="Tech Tool" />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}