// Importing icons for each section (visual meaning for users)
import {
  FaBookOpen,
  FaQuestionCircle,
  FaProjectDiagram,
  FaCubes,
  FaCode,
  FaUserCheck,
  FaChalkboardTeacher,
  FaSyncAlt
} from "react-icons/fa";

// Main component for Learning Assets understanding
export default function LearningAssetsHub() {

  // Structured data representing all learning resources
  const sections = [
    {
      icon: <FaBookOpen />, // Icon for visual representation
      title: "Course Resources",
      intro: "Updated, simplified and step-by-step learning material.",

      // What user gains
      gain: [
        "Aligned with current technologies & methodologies",
        "Beginner-friendly explanations",
        "Logical flow for complex concepts",
        "Ideal for problem-solving & practice"
      ],

      // What platform provides
      provide: [
        "Latest syllabus as per version updates",
        "Updated case studies & real-time scenarios",
        "Revised manuals as per guidelines",
        "Trending problem-solving techniques & patterns"
      ]
    },

    {
      icon: <FaQuestionCircle />,
      title: "Interview Questions",
      intro: "Daily interview-focused preparation with real expectations.",
      gain: [
        "Understand intent behind interview questions",
        "Learn correct depth of explanation",
        "Build structured & confident answers"
      ],
      provide: [
        "Latest & trending interview questions",
        "Interview materials & videos",
        "Topic-wise grouped questions",
        "Separate practical & conceptual questions"
      ]
    },

    {
      icon: <FaProjectDiagram />,
      title: "Major Projects",
      intro: "Projects that make you confident during real interviews.",
      gain: [
        "Covers all course concepts",
        "Enterprise-grade project exposure",
        "Confidence during job interviews"
      ],
      provide: [
        "GIT-based project practices",
        "CI/CD pipeline implementation",
        "Design patterns & best practices",
        "Project-specific interview questions"
      ]
    },

    {
      icon: <FaCubes />,
      title: "Capstone Mini Projects",
      intro: "Deep conceptual clarity through hands-on mini projects.",
      gain: [
        "Understand depth of each concept",
        "Clear relation between techniques",
        "Improved syntactical confidence"
      ],
      provide: [
        "100+ structured capstone projects",
        "Roadmap-based learning flow",
        "Minimalistic & powerful approach",
        "Debugging & problem-solving mastery"
      ]
    },

    {
      icon: <FaCode />,
      title: "Code Base & Class Recordings",
      intro: "Professional-grade code access for revision & interviews.",
      gain: [
        "Quick reference during interviews",
        "Learn industry-standard code structure",
        "Easy debugging & maintenance"
      ],
      provide: [
        "200+ GitHub repositories",
        "1000+ code snippets",
        "Session recordings for batch members",
        "Linting & code management practices"
      ]
    },

    {
      icon: <FaUserCheck />,
      title: "Mock Interviews & Discussions",
      intro: "Confidence building through continuous interview practice.",
      gain: [
        "Clear articulation of concepts",
        "Interview confidence & answer flow",
        "Understanding interviewer expectations"
      ],
      provide: [
        "Question-first teaching approach",
        "Interview strategy guidance",
        "Live feedback & corrections",
        "Insights from industry experts & alumni"
      ]
    },

    {
      icon: <FaChalkboardTeacher />,
      title: "Mentorship & Guidance",
      intro: "Personalized support to help you grow into a confident professional.",
      gain: [
        "Direct guidance from experienced mentors",
        "Clarity on career paths & opportunities",
        "Confidence in tackling real-world challenges",
        "Improved decision-making for interviews & projects"
      ],
      provide: [
        "One-on-one mentorship sessions",
        "Career counseling & roadmap planning",
        "Feedback on projects & assignments",
        "Continuous motivation & professional advice"
      ]
    },

    {
      icon: <FaSyncAlt />,
      title: "Latest Updates",
      intro: "Stay relevant with continuously updated technologies.",
      gain: [
        "Job readiness with latest versions",
        "Better long-term career advantage",
        "Adoption of modern best practices"
      ],
      provide: [
        "Training aligned with latest releases",
        "Projects using latest updates",
        "Performance & compatibility discussions",
        "Handling platform & version issues"
      ]
    }
  ];

  return (
    <section className="learning-assets">

      {/* ===== HEADER SECTION ===== */}
      <div className="assets-header">

        {/* Tag line */}
        <span className="assets-tag">Learning Ecosystem</span>

        {/* Main heading */}
        <h2>Course Resources & Learning Assets</h2>

        {/* Description */}
        <p>
          Everything you need — from learning materials to interviews —
          structured to make you industry-ready.
        </p>
      </div>

      {/* ===== GRID SECTION ===== */}
      <div className="assets-grid">

        {/* Loop through all sections */}
        {sections.map((sec, i) => (
          <div className="asset-card" key={i}>

            {/* Icon */}
            <div className="asset-icon">
              {sec.icon}
            </div>

            {/* Title */}
            <h3>{sec.title}</h3>

            {/* Intro text */}
            <p className="asset-intro">{sec.intro}</p>

            {/* Two-column layout */}
            <div className="asset-cols">

              {/* Left column → Gains */}
              <div>
                <h4>What You Gain</h4>
                <ul>
                  {sec.gain.map((g, j) => (
                    <li key={j}>{g}</li>
                  ))}
                </ul>
              </div>

              {/* Right column → Provides */}
              <div>
                <h4>What Edupoly Provides</h4>
                <ul>
                  {sec.provide.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}