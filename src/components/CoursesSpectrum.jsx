import {
  FaReact,
  FaNodeJs,
  FaAngular,
  FaJava,
  FaPython,
  FaAws,
  FaCode,
  FaClock,
  FaStar
} from "react-icons/fa";

export default function CoursesSpectrum() {
  const courses = [
    {
      tag: "ReactJS",
      title: "ReactJS Application Development",
      desc: "Industry best practices with real-time projects",
      hours: "100 Hrs",
      rating: "3988",
      icon: <FaReact />
    },
    {
      tag: "MERN",
      title: "Full Stack MERN Development",
      desc: "NodeJS, Express, MongoDB & ReactJS with projects",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaNodeJs />
    },
    {
      tag: "Angular",
      title: "Angular Application Development",
      desc: "Realtime application development with projects",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaAngular />
    },
    {
      tag: "MEAN",
      title: "Full Stack MEAN Development",
      desc: "NodeJS, Express, MongoDB & Angular with projects",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaAngular />
    },
    {
      tag: "Java",
      title: "Java Application Development",
      desc: "Beginner to Pro with OOPs & industry standards",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaJava />
    },
    {
      tag: "Python",
      title: "Python Programming",
      desc: "From basics to data structures with projects",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaPython />
    },
    {
      tag: "AWS & DevOps",
      title: "Cloud & DevOps Engineering",
      desc: "CI/CD, Cloud deployment & GEN AI powered workflows",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaAws />
    },
    {
      tag: "JavaScript & UI",
      title: "JavaScript & UI Development",
      desc: "HTML, CSS, Bootstrap & logic building",
      hours: "100 Hrs",
      rating: "2582",
      icon: <FaCode />
    }
  ];

  return (
    <section className="courses-spectrum">

      {/* HEADER */}
      <div className="courses-header">
        <span className="courses-tag">Programs We Offer</span>
        <h2>Courses We Provide</h2>
        <p>
          Structured, practical, and industry-aligned programs designed to
          make you job ready.
        </p>
      </div>

      {/* GRID */}
      <div className="courses-grid">
        {courses.map((course, index) => (
          <div className="course-panel" key={index}>

            {/* TOP */}
            <div className="course-top">
              <div className="course-icon">{course.icon}</div>
              <span className="course-badge">{course.tag}</span>
            </div>

            {/* BODY */}
            <h3>{course.title}</h3>
            <p className="course-desc">{course.desc}</p>

            {/* META */}
            <div className="course-meta">
              <span><FaClock /> {course.hours}</span>
              <span><FaStar /> {course.rating}</span>
            </div>

            {/* CTA */}
            <button className="course-btn">
              View Details →
            </button>

          </div>
        ))}
      </div>

    </section>
  );
}
