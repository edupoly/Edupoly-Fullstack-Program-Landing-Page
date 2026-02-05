import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ReactTraining from "./pages/ReactTraining";
import AngularTraining from "./pages/AngularTraining";
import MernTraining from "./pages/MernTraining";
import PythonTraining from "./pages/PythonTraining";
import Privacy from "./pages/Privacy";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/react-training" element={<ReactTraining />} />
          <Route path="/angular-training" element={<AngularTraining />} />
          <Route path="/mern-training" element={<MernTraining />} />
          <Route path="/python-training" element={<PythonTraining />} />
          <Route path="/privacy-policy" element={<Privacy />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
