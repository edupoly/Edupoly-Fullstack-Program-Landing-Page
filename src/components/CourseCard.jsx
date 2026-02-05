import { Link } from "react-router-dom";

export default function CourseCard({ title, desc, link }) {
  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <span>100 Hrs • Certification</span>

      <Link to={link} className="course-link">
        View Course →
      </Link>
    </div>
  );
}
