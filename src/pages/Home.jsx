// Importing all sections/components used in Home page
import Stats from "../components/Stats";
import AlumniWall from "../components/AlumniWall";
import TrainingKeyTakeaways from "../components/TrainingKeyTakeaways";
import CoursesSpectrum from "../components/CoursesSpectrum";
import LearningJourney from "../components/LearningJourney";
import SmartMarketing from "../components/SmartMarketing";
import FullstackAIPage from "../components/FullstackAIPage";

// Main Home Page Component
export default function Home() {
  return (
    <>

      {/* ===== TOP SECTIONS (Landing Blocks) ===== */}

      {/* AI + Fullstack Hero Section */}
      <FullstackAIPage />

      {/* Marketing Section (features + CTA) */}
      <SmartMarketing />

      <div className="page">

        {/* ===== HERO SECTION ===== */}
        <section className="hero-pro">

          {/* Left content */}
          <div className="hero-content">

            {/* Badge */}
            <span className="hero-badge">
              AI Driven • Industry Ready
            </span>

            {/* Main heading */}
            <h1>
              ReactJS Training in <span>Hyderabad</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              Build real-world applications with industry experts through
              practical, project-driven training.
            </p>

            {/* Key highlights */}
            <ul className="hero-points">
              <li>In-depth Technical Coverage</li>
              <li>100% Practical Hands-on</li>
              <li>Resume & Interview Preparation</li>
              <li>100+ Scenarios Solved in Class</li>
              <li>10+ Capstone Real-time Projects</li>
              <li>Limited Batch Strength</li>
              <li>Debugging & Problem Solving</li>
              <li>45+ Hrs Live Practical Sessions</li>
              <li>100+ Extended Recordings</li>
              <li>Assessments & Certification</li>
            </ul>

            {/* Call to action buttons */}
            <div className="hero-actions">
              <button className="cta-primary">
                Register Free Demo Class
              </button>

              <button className="cta-secondary">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Right side image */}
          <div className="hero-image">
            <img
              src="https://edupoly.in/assets/best-fullstack-training-hyderabad.png"
              alt="Best Fullstack Training Hyderabad"
            />
          </div>
        </section>

        {/* ===== TRUST & CONTENT SECTIONS ===== */}

        {/* Stats (ratings, students, etc.) */}
        <Stats />

        {/* Company logos (social proof) */}
        <AlumniWall />

        {/* Key training outcomes */}
        <TrainingKeyTakeaways />

        {/* Courses list */}
        <CoursesSpectrum />

        {/* Learning roadmap */}
        <LearningJourney />

      </div>
    </>
  );
}