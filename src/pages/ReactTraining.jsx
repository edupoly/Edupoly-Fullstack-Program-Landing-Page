import Navbar from "../components/Navbar";  
import ReactMasteryShowcase from "../components/ReactMasteryShowcase.jsx";
import ProjectImpactShowcase from "../components/ProjectImpactShowcase.jsx";
import CourseCurriculum from "../components/CourseCurriculum.jsx";
import LearningAssetsHub from "../components/LearningAssetsHub.jsx";
export default function ReactTraining() {
  return (
    <>
      <Navbar></Navbar>
      <ReactMasteryShowcase></ReactMasteryShowcase>
      <ProjectImpactShowcase></ProjectImpactShowcase>
      <CourseCurriculum></CourseCurriculum>
      <LearningAssetsHub></LearningAssetsHub>
    </>
  );
}
