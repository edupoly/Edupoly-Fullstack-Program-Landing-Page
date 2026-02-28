// Importing React hook for state management
import { useState } from "react";

// Importing icons for UI
import { FaChevronDown, FaBookOpen } from "react-icons/fa";

// Main component for Course Curriculum (Accordion UI)
export default function CourseCurriculum() {

  // State to track which module is open
  const [openIndex, setOpenIndex] = useState(0);

  // Curriculum data (structured modules)
  const curriculum = [
    {
      module: "Module 1",
      title: "JavaScript Foundations & Building Blocks",

      // Topics inside module
      topics: [
        "Variables: var, let, const",
        "Data Types & Operators",
        "Expressions, Statements & Blocks",
        "Conditional & Iterative Programs",
        "Pattern & Accumulation Programs",
        "Typecasting"
      ]
    },

    {
      module: "Module 2",
      title: "JavaScript Data Structures",
      topics: [
        "Arrays & Memory Indexing",
        "Searching, Sorting & Filtering",
        "Objects, JSON & Array of Objects",
        "String Immutability & Methods",
        "Working with Strings & JSON"
      ]
    },

    {
      module: "Module 3",
      title: "Functional Programming & OOP",
      topics: [
        "Functions, Parameters & Reusability",
        "Callbacks & First-class Functions",
        "IIFE, Arrow Functions & Scope",
        "call, apply, bind & this keyword",
        "Array Methods & Closures"
      ]
    },

    {
      module: "Module 4",
      title: "Asynchronous JS, Events & DOM",
      topics: [
        "DOM Creation & Manipulation",
        "Events, Event Object & Forms",
        "AJAX & Asynchronous Functions",
        "Promises, axios & API handling",
        "json-server & CRUD Operations"
      ]
    },

    {
      module: "Module 5",
      title: "TypeScript & ReactJS Foundation",
      topics: [
        "TypeScript Basics & Classes",
        "React Setup with Vite & CDN",
        "JSX, Virtual DOM",
        "State, Props & Reusability",
        "Parent-Child Communication"
      ]
    },

    {
      module: "Module 6",
      title: "Components & Lifecycle Hooks",
      topics: [
        "useEffect, useMemo, useCallback",
        "Custom Hooks & React.memo",
        "Context API & useContext",
        "Class Components & Lifecycle",
        "HOC & Pure Components"
      ]
    },

    {
      module: "Module 7",
      title: "Forms & Routing",
      topics: [
        "Formik & Validation",
        "Controlled vs Uncontrolled Forms",
        "React Router DOM",
        "SPA Navigation & Auth Routing",
        "useNavigate & useParams"
      ]
    },

    {
      module: "Module 8",
      title: "Redux & Redux Toolkit",
      topics: [
        "Redux Store & Reducers",
        "Redux Toolkit & createSlice",
        "Selectors & Performance",
        "RTK Query & API Services",
        "CRUD with json-server"
      ]
    },

    {
      module: "Module 9",
      title: "Projects & Case Studies",
      topics: [
        "CRM Project",
        "Finserve Application",
        "AI Tools in React Development",
        "Banking Layered Architecture",
        "SSR – Merits & Demerits"
      ]
    },

    {
      module: "Module 10",
      title: "Advanced JavaScript Concepts",
      topics: [
        "Event Loop",
        "Prototypes & Inheritance",
        "Error Handling & Debugging",
        "Design Patterns"
      ]
    }
  ];

  return (
    <section className="curriculum-explorer">

      {/* ===== HEADER SECTION ===== */}
      <div className="curriculum-header">

        {/* Tag */}
        <span className="curriculum-tag">Course Blueprint</span>

        {/* Title */}
        <h2>Course Curriculum</h2>

        {/* Description */}
        <p>
          A structured, industry-aligned curriculum designed to build
          strong foundations and advanced expertise.
        </p>
      </div>

      {/* ===== MODULE LIST (Accordion) ===== */}
      <div className="curriculum-list">

        {/* Loop through all modules */}
        {curriculum.map((item, index) => {

          // Check if current module is open
          const isOpen = index === openIndex;

          return (
            <div
              className={`curriculum-card ${isOpen ? "active" : ""}`}
              key={index}
            >

              {/* Header button (click to expand/collapse) */}
              <button
                className="curriculum-head"
                onClick={() =>
                  // Toggle logic (close if already open)
                  setOpenIndex(isOpen ? -1 : index)
                }
              >

                {/* Left side (icon + title) */}
                <div className="curriculum-title">
                  <FaBookOpen />

                  <div>
                    <span>{item.module}</span>
                    <h3>{item.title}</h3>
                  </div>
                </div>

                {/* Arrow icon (can rotate with CSS when active) */}
                <FaChevronDown className="arrow" />
              </button>

              {/* Body (topics list) */}
              <div className="curriculum-body">
                <ul>
                  {item.topics.map((topic, i) => (
                    <li key={i}>{topic}</li>
                  ))}
                </ul>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}