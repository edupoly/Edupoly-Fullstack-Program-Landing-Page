// Importing React (needed for JSX)
import React from "react";

// Importing ReactDOM to render React app into the DOM
import ReactDOM from "react-dom/client";

// Importing BrowserRouter for routing support
import { BrowserRouter } from "react-router-dom";

// Main App component
import App from "./App";

// Global styles
import "./index.css";
import "./App.css";

// Creating root and rendering React app into #root div (index.html)
ReactDOM.createRoot(document.getElementById("root")).render(

  // StrictMode helps detect potential issues in development
  <React.StrictMode>

    {/* Enables routing across the app */}
    <BrowserRouter>

      {/* Main application component */}
      <App />

    </BrowserRouter>

  </React.StrictMode>
);