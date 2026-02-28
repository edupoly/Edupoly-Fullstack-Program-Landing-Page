// Importing icons for visual sections
import { FaLayerGroup, FaTools, FaArrowRight } from "react-icons/fa";

// Main component that showcases real-world projects
export default function ProjectImpactShowcase() {

  // Data for all projects (acts like a mini database)
  const projects = [
    {
      title: "Finserve Project",
      image: "https://edupoly.in/assets/finserv%20project.png",

      // Features/modules implemented in the project
      modules: [
        "Loan Pre-Processing",
        "Downpayment",
        "Amount Disbursement",
        "EMI Generation",
        "Authentication",
        "Role-based Authorization (Manager / Agent / Customer)"
      ],

      // Tools & technologies used
      tools: [
        "JWT Authentication",
        "Redux Toolkit",
        "Formik",
        "Git & CI/CD",
        "Docker",
        "AWS Deployment"
      ]
    },
    {
      title: "PolyCRM Project",
      image: "https://edupoly.in/assets/PolyCRM%20project.png",
      modules: [
        "Leads",
        "Feedback",
        "Communication",
        "Accounts",
        "Authentication",
        "Role-based Authorization (Manager / Employee / Customer)"
      ],
      tools: [
        "JWT Authentication",
        "Redux Toolkit",
        "Formik",
        "Git & CI/CD",
        "Docker",
        "AWS Deployment"
      ]
    },
    {
      title: "Memory Game Project",
      image: "https://edupoly.in/assets/memory%20game.png",
      modules: [
        "Display Components",
        "Count Service",
        "Matching Logic",
        "Mapping & Randomise Service",
        "Rendering Function"
      ],
      tools: [
        "DOM UI Generation",
        "Redux Toolkit",
        "DOM Events",
        "Git & CI/CD",
        "Docker",
        "AWS Deployment"
      ]
    }
  ];

  return (
    <section className="project-impact">

      {/* ===== HEADER SECTION ===== */}
      <div className="project-impact-header">

        {/* Small tag */}
        <span className="impact-tag">Real World Exposure</span>

        {/* Main heading */}
        <h2>Projects That Prove Your Skills</h2>

        {/* Description */}
        <p>
          Our projects simulate real-world enterprise applications,
          preparing you for production-level development.
        </p>
      </div>

      {/* ===== PROJECT CARDS ===== */}
      <div className="project-cards">

        {/* Looping through all projects */}
        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            {/* Project image */}
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            {/* Project details */}
            <div className="project-content">

              {/* Project title */}
              <h3>{project.title}</h3>

              {/* Modules section */}
              <div className="project-section">
                <h4>
                  <FaLayerGroup /> Modules
                </h4>

                <ul>
                  {project.modules.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              {/* Tools section */}
              <div className="project-section">
                <h4>
                  <FaTools /> Tools & Techniques
                </h4>

                <ul>
                  {project.tools.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ===== CTA SECTION ===== */}
      <div className="projects-cta">

        {/* Call to action button */}
        <button className="cta-primary">
          View Complete List of Projects & Challenges 
          <FaArrowRight />
        </button>
      </div>

      {/* ===== CAREER SECTION (Angular Info) ===== */}
      <div className="angular-career">

        {/* Left content */}
        <div className="angular-content">

          {/* Tag */}
          <span className="impact-tag">Career Advantage</span>

          {/* Heading */}
          <h2>Why Learn Angular?</h2>

          {/* Description */}
          <p>
            Angular is a powerful framework backed by Google, widely used
            for building scalable, enterprise-grade web applications.
          </p>

          {/* Benefits list */}
          <ul>
            <li>Highly in-demand skill</li>
            <li>Excellent job opportunities</li>
            <li>Long-term technology</li>
            <li>Fast & scalable applications</li>
            <li>Strong community & Google support</li>
          </ul>
        </div>

        {/* Right image (graph or illustration) */}
        <div className="angular-graph">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="Angular Job Growth Graph"
          />
        </div>

      </div>

    </section>
  );
}