import { useState } from "react";

export default function HeroRoadmap() {
  const [open, setOpen] = useState(null);

  const toggleModule = (id) => {
    setOpen(open === id ? null : id);
  };

 const modules = [
  {
    id: "m1",
    color: "text-indigo-600",
    title: "Foundation & VibeCoding",
    desc: "Master the modern developer workflow with AI-powered coding and version control.",
    items: [
      { icon: "fab fa-git-alt text-orange-500", text: "Git & GitHub" },
      { icon: "fab fa-html5 text-red-500", text: "HTML5 & CSS3" },
      { icon: "fab fa-css3 text-blue-500", text: "Tailwind CSS" },
      { icon: "fas fa-robot text-indigo-500", text: "AI Prompt Engineering" },
    ],
  },
  {
    id: "m2",
    color: "text-purple-600",
    title: "Frontend Engineering",
    desc: "Build dynamic, highly responsive user interfaces with modern React ecosystem.",
    items: [
      { icon: "fab fa-js text-yellow-500", text: "Advanced JS / TS" },
      { icon: "fab fa-react text-blue-400", text: "React Hooks" },
      { icon: "fas fa-project-diagram text-purple-500", text: "Redux Toolkit" },
      { icon: "fas fa-server text-gray-800", text: "Next.js Basics" },
    ],
  },
  {
    id: "m3",
    color: "text-blue-600",
    title: "Backend Architecture",
    desc: "Design robust, scalable RESTful APIs and server-side logic using Node.js.",
    items: [
      { icon: "fab fa-node text-green-600", text: "Node.js & Express" },
      { icon: "fas fa-exchange-alt text-blue-500", text: "REST APIs" },
      { icon: "fas fa-shield-alt text-red-500", text: "Auth & JWT" },
      { icon: "fas fa-sitemap text-indigo-500", text: "System Design" },
    ],
  },
  {
    id: "m4",
    color: "text-emerald-600",
    title: "Databases & DevOps",
    desc: "Manage data at scale and deploy applications seamlessly into the cloud.",
    items: [
      { icon: "fas fa-leaf text-green-500", text: "MongoDB" },
      { icon: "fas fa-database text-blue-500", text: "PostgreSQL" },
      { icon: "fab fa-docker text-blue-400", text: "Docker" },
      { icon: "fab fa-aws text-orange-400", text: "AWS Cloud" },
    ],
  },
  {
    id: "m5",
    color: "text-pink-600",
    title: "AI Integration & Projects",
    desc: "Integrate advanced AI into applications and build your final production-ready capstone.",
    items: [
      { icon: "fas fa-brain text-pink-500", text: "OpenAI API" },
      { icon: "fas fa-link text-gray-600", text: "LangChain" },
      { icon: "fas fa-code-branch text-indigo-500", text: "Copilot Mastery" },
      { icon: "fas fa-rocket text-purple-600", text: "Capstone Deployment" },
    ],
  },
];

  return (
    <>
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-20 flex flex-col md:flex-row items-center min-h-[80vh]">

        {/* LEFT */}
        <div className="md:w-1/2 z-10 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Become Job Ready <br />
            Fullstack with <br />
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              AI Powered Developer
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

        {/* RIGHT ICON CLUSTER (EXACT MATCH) */}
        <div className="md:w-1/2 relative h-[400px] md:h-[500px] w-full mt-16 md:mt-0 flex justify-center items-center scale-[0.6] sm:scale-75 md:scale-100 origin-center">

          <div className="absolute w-80 h-80 bg-cyan-400/10 blur-[100px] rounded-full"></div>

          {/* CENTER */}
          <div className="absolute z-30">
            <div className="float">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" className="w-24 h-24 rounded-xl" />
            </div>
          </div>

          <div className="absolute translate-y-32 -translate-x-2 z-20">
            <div className="float delay-1">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" className="w-20 h-20 rounded-xl" />
            </div>
          </div>

          <div className="absolute -translate-x-36 -translate-y-4 z-20">
            <div className="float delay-2">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-20 h-20" />
            </div>
          </div>

          <div className="absolute translate-x-36 translate-y-2 z-20">
            <div className="float delay-3">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" className="w-20 h-20" />
            </div>
          </div>

          <div className="absolute -translate-y-36 -translate-x-4 z-20">
            <div className="float delay-4">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" className="w-16 h-16" />
            </div>
          </div>

          <div className="absolute translate-x-24 translate-y-36 z-20">
            <div className="float delay-5">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" className="w-16 h-16" />
            </div>
          </div>

          <div className="absolute translate-x-32 -translate-y-32 z-20">
            <div className="float delay-6">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" className="w-16 h-16" />
            </div>
          </div>

          <div className="absolute -translate-x-20 translate-y-48 z-10">
            <div className="float delay-7">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" className="w-16 h-16" />
            </div>
          </div>

          <div className="absolute -translate-x-52 translate-y-16 z-10 opacity-60">
            <div className="float delay-8">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" className="w-12 h-12" />
            </div>
          </div>

          <div className="absolute translate-x-52 translate-y-20 z-10">
            <div className="float delay-9">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" className="w-12 h-12" />
            </div>
          </div>

        </div>
      </section>

      {/* ROADMAP */}
    <section className="max-w-5xl mx-auto px-6 md:px-10 py-24">

  <div className="text-center mb-20">
    <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
      The Programme Roadmap
    </h2>
    <p className="text-gray-500 text-lg">
      A deep-dive into every stage of your fullstack transformation.
    </p>
  </div>

  <div className="timeline-wrapper">

    <div className="timeline-line"></div>

    {modules.map((mod, i) => {

      const isLeft = i % 2 === 0;

      return (
        <div key={mod.id} className={`timeline-row ${isLeft ? "left" : "right"}`}>

          {/* CARD */}
          <div
            onClick={() => toggleModule(mod.id)}
            className="timeline-card"
          >
            <div className="flex justify-between items-center mb-2">
              <span className={`${mod.color} font-bold text-xs uppercase tracking-widest`}>
                Module {i + 1}
              </span>

              <i
                className="fas fa-chevron-down text-gray-400 text-xs transition-transform duration-300"
                style={{
                  transform: open === mod.id ? "rotate(180deg)" : "rotate(0deg)"
                }}
              ></i>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">
              {mod.title}
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              {mod.desc}
            </p>

            {open === mod.id && (
              <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-3 text-sm font-medium text-gray-700">
                {mod.items.map((item, j) => (
                  <div key={j} className="flex items-center gap-2">
  <i className={`${item.icon}`}></i>
  <span>{item.text}</span>
</div>
                ))}
              </div>
            )}
          </div>

          {/* DOT */}
          <div className={`timeline-dot dot-${i + 1}`}>
            {i + 1}
          </div>

        </div>
      );
    })}
  </div>
</section>
    </>
  );
}