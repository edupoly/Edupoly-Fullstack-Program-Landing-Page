// Importing required components for React Training page
import Navbar from "../components/Navbar";
import ReactMasteryShowcase from "../components/ReactMasteryShowcase.jsx";
import ProjectImpactShowcase from "../components/ProjectImpactShowcase.jsx";
import CourseCurriculum from "../components/CourseCurriculum.jsx";
import LearningAssetsHub from "../components/LearningAssetsHub.jsx";

// Main page component for React Training
export default function ReactTraining() {
  return (
    <>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== HERO / COURSE INTRO ===== */}
      {/* Shows overview of React training (highlights, tools, etc.) */}
      <ReactMasteryShowcase />

      {/* ===== PROJECT SHOWCASE ===== */}
      {/* Displays real-world projects and their modules/tools */}
      <ProjectImpactShowcase />

      {/* ===== CURRICULUM ===== */}
      {/* Accordion-style module breakdown */}
      <CourseCurriculum />

      {/* ===== LEARNING ASSETS ===== */}
      {/* Resources, mentorship, interviews, etc. */}
      <LearningAssetsHub />
    </>
  );
}