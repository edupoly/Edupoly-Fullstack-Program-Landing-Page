import { useState, useEffect } from "react";

/**
 * HeroRoadmap Component
 * ----------------------
 * This component renders the landing page hero section with floating tech icons,
 * followed by a vertical timeline roadmap with expandable course modules.
 * It uses intersection observer to reveal timeline rows on scroll and a dynamic
 * progress line that fills as the user scrolls through the timeline.
 */
export default function HeroRoadmap() {
  // State to track which module is expanded (by its id)
  const [open, setOpen] = useState(null);

  /**
   * useEffect for scroll‑based animations
   * -------------------------------------
   * 1. Sets up an IntersectionObserver to add/remove the "show" class on
   *    timeline rows when they enter/exit the viewport (scroll reveal).
   * 2. Calculates the height of the timeline progress line based on how far
   *    the user has scrolled through the timeline wrapper.
   * 3. Cleans up observers and event listeners on unmount.
   */
  useEffect(() => {
    const rows = document.querySelectorAll(".timeline-row");
    const progress = document.querySelector(".timeline-progress");
    const wrapper = document.querySelector(".timeline-wrapper");

    if (!rows.length || !progress || !wrapper) return;

    // 🔥 SCROLL REVEAL – toggles "show" class when row enters/leaves viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      {
        threshold: 0.2, // trigger when at least 20% of the row is visible
      },
    );

    rows.forEach((row) => observer.observe(row));

    // 🔥 PROGRESS LINE – grows as user scrolls through the timeline
    const handleScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const total = wrapper.offsetHeight; // total height of timeline container

      // Define the vertical range where progress should start/end
      const progressStart = windowHeight * 0.2;
      const progressEnd = windowHeight * 0.8;

      // Calculate how many pixels of the wrapper are "visible" in the progress zone
      let visible = windowHeight - rect.top - progressStart;
      visible = Math.max(0, Math.min(visible, total)); // clamp between 0 and total

      const percent = (visible / total) * 100;
      progress.style.height = percent + "%";
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial calculation

    // Cleanup
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // empty dependency array: runs once on mount

  /**
   * Toggles a module's expanded state.
   * If the clicked module is already open, it closes it; otherwise it opens that module.
   * @param {string} id - The module id
   */
  const toggleModule = (id) => {
    setOpen(open === id ? null : id);
  };

  /**
   * modules array – data for each timeline card
   * Each object contains:
   * - id: unique identifier
   * - color: tailwind color name (used for module label)
   * - icon: FontAwesome class for the dot icon
   * - title, desc, tags: displayed on the card
   * - content: array of topics (for standard modules)
   * - split: optional object with "java" and "python" arrays (for the enterprise module)
   */
  const modules = [
    {
      id: "m1",
      color: "indigo",
      icon: "fas fa-code",
      title: "Foundation & AI VibeCoding",
      desc: "Build a rock-solid foundation with modern web fundamentals and AI-assisted development workflows.",
      tags: ["HTML5", "CSS3", "Git", "AI Coding"],
      content: [
        "GitHub Workflow & Collaboration",
        "Semantic HTML5 Structure",
        "Modern CSS (Flexbox + Grid)",
        "Responsive UI Design",
        "AI Prompt Engineering",
        "AI Code Generation & Debugging",
        "Deployment (Vercel / Netlify)",
        "Cloud Hosting Basics",
        "Clean Code Principles",
        "Portfolio Project",
      ],
    },
    {
      id: "m2",
      color: "cyan",
      icon: "fas fa-laptop-code",
      title: "Frontend Engineering Mastery",
      desc: "Craft high-performance, scalable frontends using React ecosystem.",
      tags: ["React", "Next.js", "Redux", "Tailwind"],
      content: [
        "Advanced JavaScript",
        "Async Programming",
        "React Hooks",
        "Component Architecture",
        "Redux Toolkit",
        "Next.js (SSR + SSG)",
        "API Integration",
        "Performance Optimization",
        "Testing",
        "SaaS Project",
      ],
    },
    {
      id: "m3",
      color: "emerald",
      icon: "fas fa-server",
      title: "Backend & Scalable Systems",
      desc: "Design secure, scalable backend systems.",
      tags: ["Node.js", "APIs", "MongoDB", "Postgres"],
      content: [
        "Node.js Internals",
        "Express Architecture",
        "REST APIs",
        "JWT & OAuth",
        "MongoDB Advanced",
        "PostgreSQL",
        "Realtime Systems",
        "Redis Caching",
        "Cloud Storage",
        "Backend Project",
      ],
    },
    {
      id: "m4",
      color: "orange",
      icon: "fas fa-sitemap",
      title: "Enterprise Engineering Track",
      desc: "Specialize in enterprise backend systems.",
      tags: ["Java", "Spring Boot", "Python", "FastAPI"],
      split: {
        java: [
          "Core Java",
          "JVM Memory",
          "Spring Boot",
          "Hibernate",
          "JUnit Testing",
        ],
        python: [
          "Python Advanced",
          "Memory Optimization",
          "FastAPI",
          "Pandas",
          "NumPy",
        ],
      },
    },
    {
      id: "m5",
      color: "rose",
      icon: "fas fa-project-diagram",
      title: "DSA & System Design",
      desc: "Crack top product companies.",
      tags: ["DSA", "System Design", "Kafka", "Scaling"],
      content: [
        "Time Complexity",
        "Data Structures",
        "Dynamic Programming",
        "Graphs",
        "System Design",
        "Scaling",
        "Sharding",
        "Kafka",
        "CAP Theorem",
        "Mock Interviews",
      ],
    },
    {
      id: "m6",
      color: "violet",
      icon: "fas fa-robot",
      title: "Advanced AI & Agent Systems",
      desc: "Build next-gen AI applications.",
      tags: ["AI", "LangChain", "RAG", "Agents"],
      content: [
        "OpenAI APIs",
        "Prompt Engineering",
        "RAG Pipelines",
        "Vector DB",
        "LangChain",
        "AI Agents",
        "Tool Calling",
        "Semantic Search",
        "Optimization",
        "AI Capstone",
      ],
    },
  ];

  /**
   * iconList – data for floating tech icons in the hero
   * Each entry: [name, imageUrl, size, topOffset, leftOffset, delayClass]
   * The top and left offsets position the icon relative to the center.
   * Delay classes are used for floating animation timing.
   */
  const iconList = [
    [
      "JavaScript",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      96,
      0,
      0,
      "",
    ],
    [
      "TypeScript",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      80,
      128,
      58,
      "delay-1",
    ],
    [
      "React",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      80,
      -16,
      -144,
      "delay-2",
    ],
    [
      "Python",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      80,
      8,
      244,
      "delay-3",
    ],
    [
      "MongoDB",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      64,
      -114,
      -35,
      "delay-4",
    ],
    [
      "Node.js",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      64,
      -24,
      106,
      "delay-5",
    ],
    [
      "Java",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      64,
      -128,
      128,
      "delay-6",
    ],
    [
      "AWS",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      64,
      112,
      -80,
      "delay-7",
    ],
    [
      "Redux",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
      48,
      64,
      -208,
      "delay-8",
    ],
    [
      "Docker",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      48,
      80,
      158,
      "delay-9",
    ],
    [
      "Git",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      64,
      -120,
      -160,
      "delay-2",
    ],
    [
      "HTML5",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      64,
      -160,
      260,
      "delay-4",
    ],
    [
      "CSS3",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      64,
      160,
      -160,
      "delay-6",
    ],
    [
      "Tailwind CSS",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      64,
      160,
      260,
      "delay-8",
    ],
    [
      "Next.js",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      48,
      -192,
      30,
      "delay-1",
    ],
    [
      "PostgreSQL",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      48,
      192,
      0,
      "delay-3",
    ],
    [
      "React Router",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/reactrouter/reactrouter-original.svg",
      56,
      -256,
      -64,
      "delay-5",
    ],
    [
      "Django",
      "https://cdn.iconscout.com/icon/free/png-256/free-django-logo-icon-svg-download-png-3029366.png",
      56,
      -270,
      80,
      "delay-7",
    ],
    [
      "Angular",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
      56,
      256,
      -64,
      "delay-2",
    ],
    [
      "DEV",
      "https://static.thenounproject.com/png/5402474-200.png",
      48,
      240,
      180,
      "delay-4",
    ],
  ];

  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-5 md:py-10 flex flex-col md:flex-row items-center min-h-[80vh]">
        {/* Left column: headline and CTA */}
        {/* Small badge */}
        <div className="md:w-1/2 z-10 text-center md:text-left">
          <span className="react-badge">
            #1 Project Based Practical Training
          </span>
          <h1
            className="text-8xl md:text-8xl md:leading-[1.25] font-extrabold leading-none bg-gradient-to-r from-[#ef4444] to-[#3b82f6] bg-clip-text text-transparent"
            id="myname"
          >
            AI Powered <br />
          </h1>
          <h1
            className="text-4xl md:text-5xl md:leading-[1.25] font-extrabold leading-none bg-gradient-to-r from-[#ef4444] to-[#3b82f6] bg-clip-text text-transparent"
            id="myname"
          >
            Fullstack Developer <br />
            <span className="bg-gradient-to-r from-[#ef4444] to-[#3b82f6] bg-clip-text text-transparent">
              Programme
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-lg mx-auto md:mx-0">
            Master the MERN stack integrated with AI & DevOps.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-indigo-700 shadow-lg transition">
              Start Learning Free
            </button>
            <button className="border border-gray-300 px-8 py-4 rounded-lg font-bold hover:bg-gray-50 transition">
              Explore Syllabus
            </button>
          </div>
        </div>

        {/* Right column: floating icon cluster */}
        <div className="md:w-1/2 relative h-[500px] w-full mt-16 md:mt-0 flex justify-center items-center scale-[0.6] sm:scale-75 md:scale-100 origin-center">
          {/* Background glow */}
          <div className="absolute w-80 h-80 bg-cyan-400/10 blur-[100px] rounded-full"></div>

          {/* Map over iconList to position each icon absolutely */}
          {iconList.map(([name, src, size, top, left, delay], i) => (
            <div
              key={name}
              className="absolute"
              style={{
                transform: `translate(${left}px, ${top}px)`,
                zIndex: i === 0 ? 30 : 20, // center icon (JS) highest z-index
              }}
            >
              {/* delay class controls floating animation offset */}
              <div className={`float ${delay}`}>
                <img
                  src={src}
                  alt={name}
                  style={{
                    width: size,
                    height: size,
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                    padding: "10px", // space for pseudo‑border effect
                    background: "transparent !important",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== ROADMAP TIMELINE SECTION ========== */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 py-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            The Programme Roadmap
          </h2>
          <p className="text-gray-500 text-lg">
            A deep-dive into every stage of your fullstack transformation.
          </p>
        </div>

        {/* Timeline container – the wrapper is used for scroll calculations */}
        <div className="timeline-wrapper">
          {/* Static vertical line */}
          <div className="timeline-line"></div>
          {/* Dynamic progress line – height updated by handleScroll */}
          <div className="timeline-progress"></div>

          {/* Render each module as a timeline row */}
          {modules.map((mod, i) => {
            const isLeft = i % 2 === 0; // alternate left/right layout

            return (
              <div
                key={mod.id}
                className={`timeline-row ${isLeft ? "left" : "right"}`}
              >
                {/* ---------- CARD ---------- */}
                <div
                  onClick={() => toggleModule(mod.id)}
                  className="timeline-card"
                >
                  {/* Header with module number and chevron icon */}
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className={`${mod.color} font-bold text-xs uppercase tracking-widest`}
                    >
                      Module {i + 1}
                    </span>
                    <i
                      className="fas fa-chevron-down text-gray-400 text-xs transition-transform duration-300"
                      style={{
                        transform:
                          open === mod.id ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    ></i>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold mt-1">
                    {mod.title}
                  </h3>

                  {/* Tags (e.g., HTML5, CSS3, etc.) */}
                  {mod.tags && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {mod.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-[10px] font-bold rounded uppercase bg-gray-200/60 text-gray-700 dark:bg-white/10 dark:text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p className="mt-3 text-sm">{mod.desc}</p>

                  {/* Expanded content – only shown when this module is open */}
                  {open === mod.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-white/10 grid grid-cols-2 gap-3 text-sm font-medium">
                      {/* Standard module: display content array as checkmark list */}
                      {!mod.split &&
                        mod.content?.map((item, j) => (
                          <div key={j} className="flex items-center gap-2">
                            <i className="fas fa-check-circle text-indigo-500 text-xs"></i>
                            <span>{item}</span>
                          </div>
                        ))}

                      {/* Special module (m4) with split Java/Python paths */}
                      {mod.split && (
                        <div className="col-span-2 grid md:grid-cols-2 gap-6">
                          <div>
                            <p className="font-bold text-xs mb-2 uppercase text-orange-500">
                              Java Path
                            </p>
                            {mod.split.java.map((item, i) => (
                              <p key={i}>{item}</p>
                            ))}
                          </div>
                          <div className="md:border-l md:pl-4">
                            <p className="font-bold text-xs mb-2 uppercase text-blue-500">
                              Python Path
                            </p>
                            {mod.split.python.map((item, i) => (
                              <p key={i}>{item}</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Expand/Collapse button */}
                  <button className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider">
                    {open === mod.id ? "Collapse" : "Expand Topics"}
                  </button>
                </div>

                {/* ---------- TIMELINE DOT (with icon) ---------- */}
                <div className={`timeline-dot dot-${i + 1}`}>
                  <i className={`${mod.icon || "fas fa-circle"} text-xs`}></i>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
