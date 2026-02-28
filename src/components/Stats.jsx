// Importing icons to visually represent each stat
import {
  FaStar,
  FaUserGraduate,
  FaBuilding,
  FaTrophy
} from "react-icons/fa";

// Main Stats component (section that displays all statistics)
export default function Stats() {
  return (
    // Section wrapper for stats
    <section className="stats-neo">
      <div className="stats-neo-wrapper">

        {/* Each NeoStat represents one stat card */}

        {/* Rating */}
        <NeoStat
          icon={<FaStar />} // Star icon for ratings
          value="4.9"
          label="Google Ratings"
        />

        {/* Students */}
        <NeoStat
          icon={<FaUserGraduate />} // Student icon
          value="12,000+"
          label="Students Enrolled"
        />

        {/* Companies */}
        <NeoStat
          icon={<FaBuilding />} // Company/building icon
          value="300+"
          label="Companies Recruited"
        />

        {/* Salary */}
        <NeoStat
          icon={<FaTrophy />} // Trophy icon for achievement
          value="29 LPA"
          label="Average Salary Achieved"
        />

      </div>
    </section>
  );
}

// Reusable component for a single stat item
function NeoStat({ icon, value, label }) {
  return (
    <div className="neo-stat">

      {/* Icon section */}
      <div className="neo-icon">
        {icon}
      </div>

      {/* Text content */}
      <div className="neo-text">
        {/* Main value (highlighted number) */}
        <h3>{value}</h3>

        {/* Description label */}
        <p>{label}</p>
      </div>
    </div>
  );
}