import { FaLayerGroup, FaTools, FaArrowRight } from "react-icons/fa";

export default function ProjectImpactShowcase() {
  const projects = [
    {
      title: "Finserve Project",
      image: "https://edupoly.in/assets/finserv%20project.png",
      modules: [
        "Loan Pre-Processing",
        "Downpayment",
        "Amount Disbursement",
        "EMI Generation",
        "Authentication",
        "Role-based Authorization (Manager / Agent / Customer)"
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

      {/* HEADER */}
      <div className="project-impact-header">
        <span className="impact-tag">Real World Exposure</span>
        <h2>Projects That Prove Your Skills</h2>
        <p>
          Our projects simulate real-world enterprise applications,
          preparing you for production-level development.
        </p>
      </div>

      {/* PROJECTS */}
      <div className="project-cards">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <div className="project-section">
                <h4><FaLayerGroup /> Modules</h4>
                <ul>
                  {project.modules.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="project-section">
                <h4><FaTools /> Tools & Techniques</h4>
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

      {/* CTA */}
      <div className="projects-cta">
        <button className="cta-primary">
          View Complete List of Projects & Challenges <FaArrowRight />
        </button>
      </div>

      {/* WHY ANGULAR */}
      <div className="angular-career">

        <div className="angular-content">
          <span className="impact-tag">Career Advantage</span>
          <h2>Why Learn Angular?</h2>
          <p>
            Angular is a powerful framework backed by Google, widely used
            for building scalable, enterprise-grade web applications.
          </p>

          <ul>
            <li>Highly in-demand skill</li>
            <li>Excellent job opportunities</li>
            <li>Long-term technology</li>
            <li>Fast & scalable applications</li>
            <li>Strong community & Google support</li>
          </ul>
        </div>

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
