import {
  FaStar,
  FaUserGraduate,
  FaBuilding,
  FaTrophy
} from "react-icons/fa";

export default function Stats() {
  return (
    <section className="stats-neo">
      <div className="stats-neo-wrapper">

        <NeoStat
          icon={<FaStar />}
          value="4.9"
          label="Google Ratings"
        />

        <NeoStat
          icon={<FaUserGraduate />}
          value="12,000+"
          label="Students Enrolled"
        />

        <NeoStat
          icon={<FaBuilding />}
          value="300+"
          label="Companies Recruited"
        />

        <NeoStat
          icon={<FaTrophy />}
          value="29 LPA"
          label="Average Salary Achieved"
        />

      </div>
    </section>
  );
}

function NeoStat({ icon, value, label }) {
  return (
    <div className="neo-stat">
      <div className="neo-icon">{icon}</div>
      <div className="neo-text">
        <h3>{value}</h3>
        <p>{label}</p>
      </div>
    </div>
  );
}
