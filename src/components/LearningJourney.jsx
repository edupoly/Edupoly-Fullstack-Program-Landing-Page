// Importing icons for each section (visual clarity)
import {
  FaBookOpen,
  FaQuestionCircle,
  FaProjectDiagram,
  FaCubes,
  FaCode,
  FaUserCheck,
  FaSyncAlt
} from "react-icons/fa";

// Main component for Learning Journey section
export default function LearningJourney() {

  // Data for each learning stage (acts like structured content config)
  const sections = [
    {
      icon: <FaBookOpen />, // Icon for this section
      title: "Course Resources",
      intro: "Updated, simplified and step-by-step resource material.",

      // Benefits user gains
      benefits: [
        "Aligned with latest technology & methodologies",
        "Easy to grasp for beginners",
        "Logical flow for complex topics",
        "Ideal for problem-solving & practice"
      ],

      // What platform provides
      provides: [
        "Latest syllabus as per version updates",
        "Updated case studies & use cases",
        "Revised manuals based on guidelines",
        "Trending problem-solving techniques & patterns"
      ]
    },

    {
      icon: <FaQuestionCircle />,
      title: "Interview Questions",
      intro: "Daily interview-focused training with real expectations.",
      benefits: [
        "Understand real intent behind interview questions",
        "Learn correct depth of explanation",
        "Build structured interview answers"
      ],
      provides: [
        "Latest & trending interview questions",
        "Materials & videos for preparation",
        "Topic-wise grouped questions",
        "Separate practical & conceptual questions"
      ]
    },

    {
      icon: <FaProjectDiagram />,
      title: "Major Projects",
      intro: "Projects that make you confident during interviews.",
      benefits: [
        "Covers all course concepts",
        "Industry-ready project structure",
        "Boosts confidence during job interviews"
      ],
      provides: [
        "GIT-based project practices",
        "CI/CD pipeline implementation",
        "Design patterns & best practices",
        "Project-based interview questions"
      ]
    },

    {
      icon: <FaCubes />,
      title: "Capstone Mini Projects",
      intro: "Deep conceptual clarity through hands-on mini projects.",
      benefits: [
        "Understand depth of each concept",
        "Relate concepts practically",
        "Improve syntactical confidence"
      ],
      provides: [
        "100+ structured mini projects",
        "Clear roadmap-based learning",
        "Minimalistic yet powerful approach",
        "Debugging & problem-solving mastery"
      ]
    },

    {
      icon: <FaCode />,
      title: "Code Base & Class Recordings",
      intro: "Professional code access for revision and interviews.",
      benefits: [
        "Quick reference during interviews",
        "Learn professional code structuring",
        "Easier debugging & maintenance"
      ],
      provides: [
        "200+ GitHub repositories",
        "1000+ code snippets",
        "Session recordings for batch members",
        "Advanced linting & code management"
      ]
    },

    {
      icon: <FaUserCheck />,
      title: "Mock Interviews & Daily Discussions",
      intro: "Interview confidence through continuous practice.",
      benefits: [
        "Clear articulation of concepts",
        "Confidence & answer flow",
        "Understanding interviewer expectations"
      ],
      provides: [
        "Question-first teaching approach",
        "Interview strategy guidance",
        "In-session feedback & corrections",
        "Insights from industry experts & alumni"
      ]
    },

    {
      icon: <FaSyncAlt />,
      title: "Latest Updates",
      intro: "Stay ahead with continuously updated technology.",
      benefits: [
        "Stay relevant with latest versions",
        "Better job longevity",
        "Adopt modern best practices"
      ],
      provides: [
        "Training aligned with latest releases",
        "Project demos with new updates",
        "Performance & compatibility discussions",
        "Handling platform & version issues"
      ]
    }
  ];

  return (
    <section className="learning-journey">

      {/* ===== HEADER SECTION ===== */}
      <div className="journey-header">

        {/* Small tag */}
        <span className="journey-tag">Learning Experience</span>

        {/* Main heading */}
        <h2>Your Complete Learning Journey at Edupoly</h2>

        {/* Description */}
        <p>
          From fundamentals to interviews — every stage is structured,
          practical, and industry aligned.
        </p>
      </div>

      {/* ===== JOURNEY TRACK ===== */}
      <div className="journey-track">

        {/* Loop through all sections */}
        {sections.map((item, index) => (
          <div className="journey-card" key={index}>

            {/* Icon section */}
            <div className="journey-icon">
              {item.icon}
            </div>

            {/* Content section */}
            <div className="journey-content">

              {/* Title */}
              <h3>{item.title}</h3>

              {/* Intro line */}
              <p className="journey-intro">{item.intro}</p>

              {/* Two-column layout */}
              <div className="journey-columns">

                {/* Left column → Benefits */}
                <div>
                  <h4>What You Gain</h4>
                  <ul>
                    {item.benefits.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>

                {/* Right column → Platform provides */}
                <div>
                  <h4>What Edupoly Provides</h4>
                  <ul>
                    {item.provides.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}