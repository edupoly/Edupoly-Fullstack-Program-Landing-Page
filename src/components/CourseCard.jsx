// Importing Link for internal navigation (React Router)
import { Link } from "react-router-dom";

// Reusable Course Card component
// Props:
// - title → course name
// - desc → short description
// - link → route to navigate when clicked

export default function CourseCard({ title, desc, link }) {
  return (
    // Card container
    <div className="course-card">

      {/* Course title */}
      <h3>{title}</h3>

      {/* Course description */}
      <p>{desc}</p>

      {/* Static info (can be dynamic later) */}
      <span>100 Hrs • Certification</span>

      {/* Navigation link to course page */}
      <Link to={link} className="course-link">
        View Course →
      </Link>
    </div>
  );
}