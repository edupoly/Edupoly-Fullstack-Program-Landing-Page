// Importing routing components from react-router-dom
import { Routes, Route } from "react-router-dom";

// Importing common layout components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer";

// Importing all pages
import Home from "./pages/Home";
import ReactTraining from "./pages/ReactTraining";
import AngularTraining from "./pages/AngularTraining";
import MernTraining from "./pages/MernTraining";
import PythonTraining from "./pages/PythonTraining";
import Privacy from "./pages/Privacy";

// Main App component (root of the application)
export default function App() {
  return (
    <>
      {/* ===== GLOBAL NAVBAR ===== */}
      {/* This will appear on all pages */}
      <Navbar />

      {/* ===== MAIN CONTENT AREA ===== */}
      <main className="app-container">

        {/* Routing configuration */}
        <Routes>

          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* Course pages */}
          <Route path="/react-training" element={<ReactTraining />} />
          <Route path="/angular-training" element={<AngularTraining />} />
          <Route path="/mern-training" element={<MernTraining />} />
          <Route path="/python-training" element={<PythonTraining />} />

          {/* Legal page */}
          <Route path="/privacy-policy" element={<Privacy />} />

        </Routes>
      </main>

      {/* ===== GLOBAL FOOTER ===== */}
      {/* This will appear on all pages */}
      <Footer />
    </>
  );
}